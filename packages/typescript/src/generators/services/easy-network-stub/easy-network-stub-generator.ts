import { resolve } from 'node:path';

import {
  adjustCasing,
  type ApiEndpoint,
  type ApiSchema,
  type ApiService,
  type AppendValueGroup,
  appendValueGroup,
  builderTemplate as s,
  getSourceDisplayName,
  type MaybePromise,
  toCasing,
} from '@goast/core';

import { ts } from '../../../ast/index.ts';
import type { TypeScriptExportOutput } from '../../../common-results.ts';
import { TypeScriptFileBuilder } from '../../../file-builder.ts';
import { TypeScriptFileGenerator } from '../../file-generator.ts';
import type { TypeScriptEasyNetworkStubGeneratorContext, TypeScriptEasyNetworkStubGeneratorOutput } from './models.ts';

type Context = TypeScriptEasyNetworkStubGeneratorContext;
type Output = TypeScriptEasyNetworkStubGeneratorOutput;
type Builder = TypeScriptFileBuilder;

/**
 * Generates the stub class of one API service.
 * @template TOutput The type of the output returned for the service.
 * @see DefaultTypeScriptEasyNetworkStubGenerator
 */
export interface TypeScriptEasyNetworkStubGenerator<TOutput extends Output = Output> {
  /**
   * Generates the stub file of the service in the context and returns the export that was written.
   * @param ctx The context of the service to generate.
   * @returns The output for the service, or a promise that resolves to it.
   */
  generate(ctx: Context): MaybePromise<TOutput>;
}

/**
 * The default implementation of `TypeScriptEasyNetworkStubGenerator`. It writes the stub class of one service to
 * `{outputDir}/{stubsDir}/{service}.stubs.ts`, where `{service}` is the kebab-cased service name. The class extends
 * `EasyNetworkStubBase` and has a responder, a request list and a `stub_*` method for each endpoint.
 * Extend it to customize the output.
 * @see TypeScriptEasyNetworkStubsGenerator
 */
export class DefaultTypeScriptEasyNetworkStubGenerator
  extends TypeScriptFileGenerator<Context, Output>
  implements TypeScriptEasyNetworkStubGenerator
{
  /**
   * Generates the stub file of the service and returns the export that was written.
   * @param ctx The context of the service to generate.
   * @returns The `component` (the stub class name) and `filePath` of the generated stub class.
   */
  public generate(ctx: Context): MaybePromise<Output> {
    const operations = ctx.config.stubStyle === 'classes' ? {} : this.generateOperations(ctx);
    if (ctx.config.stubStyle === 'functions') {
      return { operations };
    }

    const filePath = this.getStubFilePath(ctx);
    const name = this.getStubClassName(ctx);

    TypeScriptFileBuilder.generate({
      logName: `stub ${name}`,
      filePath,
      options: ctx.config,
      generator: (b) => {
        if (ctx.config.stubStyle === 'classes') {
          this.logEndpoints(ctx);
        }
        b.append(this.getStubFileContent(ctx));
      },
    });

    return {
      filePath,
      component: name,
      operations,
    };
  }

  protected logEndpoints(ctx: Context): void {
    ctx.service.endpoints.forEach((endpoint) => {
      console.log(
        `  ${getSourceDisplayName(ctx.data, endpoint)} [${toCasing(endpoint.name, ctx.config.functionNameCasing)}]`,
      );
    });
  }

  protected generateOperations(ctx: Context): Record<string, TypeScriptExportOutput[]> {
    this.logEndpoints(ctx);
    const result: Record<string, TypeScriptExportOutput[]> = {};
    for (const endpoint of ctx.service.endpoints) {
      if (this.getOperationOwnerService(ctx, endpoint).id !== ctx.service.id) continue;
      const filePath = this.getOperationFilePath(ctx, endpoint);
      TypeScriptFileBuilder.generate({
        logName: `stub functions ${this.getEndpointStubMethodName(ctx, endpoint)}`,
        filePath,
        options: ctx.config,
        generator: (b) => b.append(this.getOperationFileContent(ctx, endpoint)),
      });
      result[endpoint.id] = [
        this.getEndpointStubMethodName(ctx, endpoint),
        this.getEndpointRequestsPropertyName(ctx, endpoint),
        this.getEndpointClearRequestsFunctionName(ctx, endpoint),
      ].map((component) => ({ component, filePath }));
    }
    return result;
  }

  protected getOperationFileContent(ctx: Context, endpoint: ApiEndpoint): AppendValueGroup<Builder> {
    const requestType = this.getSchemaType(ctx, endpoint.requestBody?.content[0].schema);
    const route = this.getEndpointRouteConstantName(ctx, endpoint);
    const matcher = this.getEndpointRequestMatcherName(ctx, endpoint);
    const requestInfoType = ctx.refs.stubRequestInfo([ts.typeof(route), requestType]);
    return appendValueGroup(
      [
        ts.variable(route, { readonly: true, value: s`${ts.string(this.getStubRoute(ctx, endpoint))} as const` }),
        this.getResponderVariable(ctx, endpoint),
        ts.function<Builder>(matcher, {
          parameters: [ts.parameter('item', { type: ctx.refs.stubRequestItem() })],
          returnType: ts.refs.boolean(),
          body: s`return item.method === ${ts.string(endpoint.method.toUpperCase())} && item.route === ${route};`,
        }),
        ts.function<Builder>(this.getEndpointStubMethodName(ctx, endpoint), {
          export: true,
          parameters: [
            ts.parameter('stub', { type: ctx.refs.easyNetworkStubWrapper() }),
            ts.parameter('response', {
              type: ctx.refs.strictRouteResponseCallback([
                requestType,
                ts.typeof(route),
                ts.typeof(this.getResponderVariableName(ctx, endpoint)),
              ]),
            }),
          ],
          returnType: ctx.refs.stubHandle(),
          body: s`return stub.stub2<${requestType}>()(${s.indent`
              ${ts.string(endpoint.method.toUpperCase())},
              ${route},
              async (request) => {${s.indent`
                throw await response(${this.getResponderVariableName(ctx, endpoint)}, request);`}
              }`}
            );`,
        }),
        ts.function<Builder>(this.getEndpointRequestsPropertyName(ctx, endpoint), {
          export: true,
          parameters: [ts.parameter('stub', { type: ctx.refs.easyNetworkStubWrapper() })],
          returnType: ts.arrayType(requestInfoType, { readonly: true }),
          body: s`return stub.requests.filter(${matcher}).map((x) => x.request as ${requestInfoType});`,
        }),
        ts.function<Builder>(this.getEndpointClearRequestsFunctionName(ctx, endpoint), {
          export: true,
          parameters: [ts.parameter('stub', { type: ctx.refs.easyNetworkStubWrapper() })],
          returnType: ts.refs.void_(),
          body: s`stub.clearRequests(${matcher});`,
        }),
      ],
      '\n',
    );
  }

  protected getStubFileContent(ctx: Context): AppendValueGroup<Builder> {
    if (ctx.config.stubStyle !== 'classes') {
      return appendValueGroup([this.getWrapperStubClass(ctx)], '\n');
    }
    return appendValueGroup(
      [...ctx.service.endpoints.map((endpoint) => this.getResponderVariable(ctx, endpoint)), this.getStubClass(ctx)],
      '\n',
    );
  }

  protected getResponderVariable(ctx: Context, endpoint: ApiEndpoint): ts.Variable<Builder> {
    return ts.variable(this.getResponderVariableName(ctx, endpoint), {
      readonly: true,
      value: ts.call(
        ctx.refs.getStubResponder([
          ts.objectType({
            members: Object.entries(this.getEndpointStatusCodes(ctx, endpoint)).map(([statusCode, type]) =>
              ts.property<Builder>(statusCode, { type }),
            ),
          }),
        ]),
        [],
      ),
    });
  }

  protected getStubClass(ctx: Context): ts.Class<Builder> {
    return ts.class(this.getStubClassName(ctx), {
      export: true,
      extends: ctx.refs.easyNetworkStubBase(),
      members: [
        ...ctx.service.endpoints.map((endpoint) =>
          ts.property<Builder>(this.getEndpointPathPropertyName(ctx, endpoint), {
            static: true,
            readonly: true,
            accessModifier: 'private',
            value: s`${ts.string(this.getStubRoute(ctx, endpoint))} as const`,
          }),
        ),
        '\n',
        ...ctx.service.endpoints.map((endpoint) =>
          ts.property<Builder>(this.getEndpointRequestsFieldName(ctx, endpoint), {
            readonly: true,
            accessModifier: 'private',
            type: this.getEndpointRequestsType(ctx, endpoint),
            value: ts.tuple([]),
          }),
        ),
        '\n',
        ...ctx.service.endpoints.map((endpoint) =>
          ts.property<Builder>(this.getEndpointRequestsPropertyName(ctx, endpoint), {
            readonly: true,
            accessModifier: 'public',
            type: this.getEndpointRequestsType(ctx, endpoint, { readonly: true }),
            get: ts.property.getter({
              body: appendValueGroup([`return this.${this.getEndpointRequestsFieldName(ctx, endpoint)};`], '\n'),
            }),
          }),
        ),
        ...ctx.service.endpoints.map((endpoint) => this.getEndpointStubMethod(ctx, endpoint)),
        ts.method('reset', {
          accessModifier: 'public',
          override: true,
          returnType: ts.refs.void_(),
          body: appendValueGroup(
            [
              ...ctx.service.endpoints.map(
                (endpoint) => `this.${this.getEndpointRequestsFieldName(ctx, endpoint)}.length = 0;`,
              ),
              'super.reset();',
            ],
            '\n',
          ),
        }),
      ],
    });
  }

  protected getWrapperStubClass(ctx: Context): ts.Class<Builder> {
    const example = ctx.service.endpoints[0];
    return ts.class(this.getStubClassName(ctx), {
      doc: ts.doc({
        tags: [
          ts.docTag(
            'deprecated',
            'Use the stub functions instead' +
              (example ? ` (e.g. \`${this.getEndpointStubMethodName(ctx, example)}\`)` : '') +
              ' with an `EasyNetworkStubWrapper`.',
          ),
        ],
      }),
      export: true,
      extends: ctx.refs.easyNetworkStubBase(),
      members: [
        ...ctx.service.endpoints.map((endpoint) => {
          const fn = this.getOperationReference(ctx, endpoint, this.getEndpointRequestsPropertyName(ctx, endpoint));
          return ts.property<Builder>(this.getEndpointRequestsPropertyName(ctx, endpoint), {
            readonly: true,
            accessModifier: 'public',
            type: ts.refs.returnType([ts.typeof(fn)]),
            get: ts.property.getter({ body: s<Builder>`return ${fn}(this.stubWrapper);` }),
          });
        }),
        ...ctx.service.endpoints.map((endpoint) => {
          const fn = this.getOperationReference(ctx, endpoint, this.getEndpointStubMethodName(ctx, endpoint));
          return ts.method<Builder>(this.getEndpointStubMethodName(ctx, endpoint), {
            accessModifier: 'public',
            parameters: [ts.parameter('response', { type: s<Builder>`Parameters<typeof ${fn}>[1]` })],
            returnType: 'this',
            body: appendValueGroup([s<Builder>`${fn}(this.stubWrapper, response);`, 'return this;'], '\n'),
          });
        }),
        ts.method('reset', {
          accessModifier: 'public',
          override: true,
          returnType: ts.refs.void_(),
          body: appendValueGroup<Builder>(
            [
              ...ctx.service.endpoints.map(
                (endpoint) =>
                  s<Builder>`${this.getOperationReference(
                    ctx,
                    endpoint,
                    this.getEndpointClearRequestsFunctionName(ctx, endpoint),
                  )}(this.stubWrapper);`,
              ),
              'super.reset();',
            ],
            '\n',
          ),
        }),
      ],
    });
  }

  protected getOperationReference(ctx: Context, endpoint: ApiEndpoint, name: string): ts.Reference<Builder> {
    return ts.reference<Builder>(name, this.getOperationFilePath(ctx, endpoint));
  }

  /**
   * Gets the service whose directory holds the stub functions of an endpoint. An endpoint with several tags belongs to
   * several services, but its functions are generated only once, for the first of them in `ctx.data.services`.
   */
  protected getOperationOwnerService(ctx: Context, endpoint: ApiEndpoint): ApiService {
    return ctx.data.services.find((x) => x.endpoints.some((e) => e.id === endpoint.id)) ?? ctx.service;
  }

  protected getOperationFilePath(ctx: Context, endpoint: ApiEndpoint): string {
    return resolve(
      ctx.config.outputDir,
      ctx.config.stubsDir,
      toCasing(this.getOperationOwnerService(ctx, endpoint).name, ctx.config.fileNameCasing),
      `${toCasing(endpoint.name, ctx.config.stubFileNameCasing ?? ctx.config.fileNameCasing)}.ts`,
    );
  }

  protected getEndpointRouteConstantName(ctx: Context, endpoint: ApiEndpoint): string {
    return toCasing(endpoint.name + '_Route', ctx.config.constantNameCasing);
  }

  protected getEndpointRequestMatcherName(ctx: Context, endpoint: ApiEndpoint): string {
    return toCasing('is_' + endpoint.name + '_Request', ctx.config.functionNameCasing);
  }

  protected getEndpointClearRequestsFunctionName(ctx: Context, endpoint: ApiEndpoint): string {
    return toCasing('clear_' + endpoint.name + '_Requests', ctx.config.functionNameCasing);
  }

  protected getEndpointRequestsType(
    ctx: Context,
    endpoint: ApiEndpoint,
    options?: { readonly?: boolean },
  ): ts.Type<Builder> {
    return ts.arrayType(
      ctx.refs.stubRequestInfo([
        ts.typeof(ts.call([this.getStubClassName(ctx), this.getEndpointPathPropertyName(ctx, endpoint)])),
        this.getSchemaType(ctx, endpoint.requestBody?.content[0].schema),
      ]),
      options,
    );
  }

  protected getEndpointStubMethod(ctx: Context, endpoint: ApiEndpoint): ts.Method<Builder> {
    const requestType = this.getSchemaType(ctx, endpoint.requestBody?.content[0].schema);
    return ts.method(this.getEndpointStubMethodName(ctx, endpoint), {
      accessModifier: 'public',
      parameters: [
        ts.parameter('response', {
          type: ctx.refs.strictRouteResponseCallback([
            requestType,
            ts.typeof(ts.call([this.getStubClassName(ctx), this.getEndpointPathPropertyName(ctx, endpoint)])),
            ts.typeof(this.getResponderVariableName(ctx, endpoint)),
          ]),
        }),
      ],
      returnType: 'this',
      body: appendValueGroup(
        [
          s`this.stubWrapper.stub2<${requestType}>()(${s.indent`
              ${ts.string(endpoint.method.toUpperCase())},
              ${this.getStubClassName(ctx)}.${this.getEndpointPathPropertyName(ctx, endpoint)},
              async (request) => {${s.indent`
                if (this.stubWrapper.options.rememberRequests) {${s.indent`
                  this.${this.getEndpointRequestsFieldName(ctx, endpoint)}.push(request);`}
                }
                throw await response(${this.getResponderVariableName(ctx, endpoint)}, request);`}
              }`}
            );`,
          'return this;',
        ],
        '\n',
      ),
    });
  }

  protected getStubFilePath(ctx: Context): string {
    return resolve(
      ctx.config.outputDir,
      ctx.config.stubsDir,
      `${toCasing(ctx.service.name, ctx.config.stubFileNameCasing ?? ctx.config.fileNameCasing)}.ts`,
    );
  }

  protected getResponderVariableName(ctx: Context, endpoint: ApiEndpoint): string {
    return toCasing(endpoint.name + '_Responder', ctx.config.propertyNameCasing);
  }

  protected getStubClassName(ctx: Context): string {
    return toCasing(ctx.service.name + '_Stubs', ctx.config.typeNameCasing);
  }

  protected getEndpointPathPropertyName(ctx: Context, endpoint: ApiEndpoint): string {
    return toCasing(endpoint.name + '_Path', ctx.config.constantNameCasing);
  }

  protected getEndpointRequestsFieldName(ctx: Context, endpoint: ApiEndpoint): string {
    return toCasing(endpoint.name + '_Requests', adjustCasing(ctx.config.propertyNameCasing, { prefix: '_' }));
  }

  protected getEndpointRequestsPropertyName(ctx: Context, endpoint: ApiEndpoint): string {
    return toCasing(endpoint.name + '_Requests', ctx.config.propertyNameCasing);
  }

  protected getEndpointStubMethodName(ctx: Context, endpoint: ApiEndpoint): string {
    return toCasing('stub_' + endpoint.name, ctx.config.functionNameCasing);
  }

  protected getStubRoute(ctx: Context, endpoint: ApiEndpoint): string {
    let path = endpoint.path;
    let isFirstQueryParam = true;
    for (const param of endpoint.parameters) {
      let type = (
        (param.schema && ctx.input.typescript.models[param.schema.id]?.component) ??
        ts.refs.unknown.name
      ).replace(/^readonly /, '');

      const arrayMatch = /^\((.*)\)\[\]$/.exec(type);
      if (arrayMatch !== null) {
        type = `${arrayMatch[1]}[]`;
      }

      if (param.target === 'path') {
        path = path.replace(`{${param.name}}`, `{${param.name}${param.required ? '' : '?'}:${type}}`);
      } else if (param.target === 'query') {
        path = path + (isFirstQueryParam ? '?' : '&') + `{${param.name}${param.required ? '' : '?'}:${type}}`;
        isFirstQueryParam = false;
      }
    }
    return path.replace(/^\/+/, '');
  }

  protected getEndpointStatusCodes(ctx: Context, endpoint: ApiEndpoint): Record<number, ts.Type<Builder>> {
    return Object.fromEntries([
      ...Object.entries(ctx.config.defaultStatusCodeResponseTypes).map(([key, value]) => [
        key,
        typeof value === 'function' ? this.getSchemaType(ctx, value(ctx.data.schemas)) : value,
      ]),
      ...endpoint.responses
        .filter((x) => x.statusCode)
        .map((x) => [x.statusCode, this.getSchemaType(ctx, x.contentOptions[0]?.schema, ts.refs.never())]),
    ]);
  }

  protected getSchemaType(ctx: Context, schema: ApiSchema | undefined, fallback?: ts.Type<Builder>): ts.Type<Builder> {
    const output = schema && ctx.input.typescript.models[schema.id];
    if (!output) return fallback ?? this.getAnyType(ctx);
    return (b) => b.appendModelUsage(output);
  }
}
