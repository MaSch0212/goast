import { describe, expect, it } from 'vitest';

import {
  describeTransportFailure,
  diffResponse,
  formatDeviations,
  issueCase,
  readResponse,
  requireDocker,
  verifyWireDeviations,
  wireRootDir,
  wireSnapshotFile,
} from '@goast/test-harness';

import { casesFor } from '../../cases/cases.ts';
import { SERVER_UNITS } from './build.ts';
import { withServer } from './server.ts';

/** Same gate as tier 4's other Docker legs. `pnpm test:integration:csharp-servers` sets this. */
const enabled = (process.env.GOAST_INTEGRATION ?? '') !== '';

// Checked once, before the first container, rather than inside each `it`: a missing daemon should fail
// immediately, not after this file has already compiled a project.
if (enabled) await requireDocker();

for (const unit of SERVER_UNITS) {
  describe.skipIf(!enabled)(`integration/${unit.id}`, () => {
    it(
      'answers every server case and records its deviations',
      async () => {
        const cases = casesFor(unit.profile, 'server');

        // Per case, keyed by case id. Populated inside the container's lifetime and asserted after it, so a failure
        // to stop the container cannot leave assertions unrun.
        const responses = new Map<string, Awaited<ReturnType<typeof readResponse>>>();
        const failures = new Map<string, string>();
        type RequestError = { status: number; contentType: string | null; body: string };
        let requestError: RequestError | undefined;
        let validationError: RequestError | undefined;

        await withServer(unit, async (baseUrl, container) => {
          for (const apiCase of cases) {
            // Sequential, in table order, one request per case: attribution is exact, and cases sharing an operation
            // (`updatePet/json` and `updatePet/form`) are told apart by which response *this* call returned.
            try {
              responses.set(apiCase.id, await readResponse(await issueCase(baseUrl, apiCase)));
            } catch (error) {
              // A transport-level failure is a result, not a reason to abandon the run.
              failures.set(apiCase.id, describeTransportFailure(error));
            }
          }

          // Not a case of the table, which the other server legs share: an unreadable body, which the generated code
          // answers with the problem the implementations' `CreateErrorBody` supplies (`GoastProblem`).
          const response = await fetch(`${baseUrl}/pets/abc`, {
            method: 'PUT',
            headers: { 'content-type': 'application/json' },
            body: '{"name":',
          });
          requestError = {
            status: response.status,
            contentType: response.headers.get('content-type'),
            body: await response.text(),
          };

          // A body that is read but not valid: a null item in a nested list and one in a top-level list of the body,
          // whose violations `CreateErrorBody` lists one by one, keyed by their wire paths.
          const invalid = await fetch(`${baseUrl}/pets`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', authorization: 'Bearer secret-token' },
            body: JSON.stringify({
              id: 'new2',
              name: 'Rex',
              friend: { id: 'f1', name: 'Pal', toys: [null] },
              toys: [{ name: 'Ball' }, null],
            }),
          });
          validationError = {
            status: invalid.status,
            contentType: invalid.headers.get('content-type'),
            body: await invalid.text(),
          };

          // The server must still be up: if it died partway through, every later case recorded a transport failure
          // that says nothing about the generated code.
          expect(container.running(), `the server exited during the run\n\n${container.output()}`).toBe(true);
        });

        expect([...responses.keys(), ...failures.keys()].sort(), 'a case was never driven').toEqual(
          cases.map((c) => c.id).sort(),
        );

        for (const apiCase of cases) {
          const response = responses.get(apiCase.id);
          const deviations =
            response === undefined
              ? [
                  {
                    field: 'response',
                    expected: `status ${apiCase.response.status}`,
                    actual: `no response at all (${failures.get(apiCase.id)})`,
                  },
                ]
              : diffResponse(apiCase.response, response);

          await verifyWireDeviations(
            wireSnapshotFile(wireRootDir, unit.id, apiCase.id),
            formatDeviations(deviations),
            // The default would print `pnpm test:integration`, which does not set `GOAST_INTEGRATION` and cannot
            // regenerate a single artifact in this directory.
            { updateCommand: 'pnpm test:integration:csharp-servers' },
          );
        }

        // Written through `ApiJsonSupport.Options`, the problem keeps its RFC 9457 shape: the extension and the errors
        // at the top level, the unset `type` and `instance` left out.
        expect(requestError?.status, requestError?.body).toBe(400);
        expect(requestError?.contentType).toBe('application/problem+json');
        const problem = JSON.parse(requestError!.body) as Record<string, unknown>;
        expect(Object.keys(problem).sort()).toEqual(['detail', 'errors', 'status', 'title', 'traceId']);
        expect(problem).toMatchObject({
          title: 'One or more validation errors occurred.',
          status: 400,
          detail: expect.stringMatching(/^The request body is not valid: /),
          traceId: expect.any(String),
        });
        // Not a validation failure: the exception carries no violations, so the message is the only error.
        expect(problem.errors).toEqual({ body: [problem.detail] });

        expect(validationError?.status, validationError?.body).toBe(400);
        expect(validationError?.contentType).toBe('application/problem+json');
        const validationProblem = JSON.parse(validationError!.body) as Record<string, unknown>;
        expect(validationProblem).toMatchObject({
          title: 'One or more validation errors occurred.',
          status: 400,
          detail: 'The request body is not valid: friend.toys[0]: Must not be null. toys[1]: Must not be null.',
        });
        expect(validationProblem.errors).toEqual({
          'friend.toys[0]': ['Must not be null.'],
          'toys[1]': ['Must not be null.'],
        });
      },
      20 * 60 * 1000,
    );
  });
}
