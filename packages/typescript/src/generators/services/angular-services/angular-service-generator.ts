import { resolve } from 'node:path';

import {
  type ApiComponent,
  type ApiEndpoint,
  type ApiResponse,
  type ApiSchema,
  type ApiService,
  type AppendValue,
  type AppendValueGroup,
  appendValueGroup,
  type BasicAppendValue,
  builderTemplate as s,
  getSourceDisplayName,
  type MaybePromise,
  notNullish,
  type Nullable,
  toCasing,
} from '@goast/core';

import { ts } from '../../../ast/index.ts';
import type { TypeScriptExportOutput } from '../../../common-results.ts';
import { TypeScriptFileBuilder } from '../../../file-builder.ts';
import { getSourceDocLine, toTypeScriptIdentifier } from '../../../utils.ts';
import { TypeScriptFileGenerator } from '../../file-generator.ts';
import type { TypeScriptAngularServiceGeneratorContext, TypeScriptAngularServiceGeneratorOutput } from './models.ts';

type Context = TypeScriptAngularServiceGeneratorContext;
type Output = TypeScriptAngularServiceGeneratorOutput;
type Builder = TypeScriptFileBuilder;

/**
 * Generates the Angular service class and the response models of a single OpenAPI service. Implement it to replace the
 * default service generation.
 * @template TOutput The type of the result that is returned for the service.
 */
export interface TypeScriptAngularServiceGenerator<TOutput extends Output = Output> {
  /**
   * Generates the response models and the service class of the service in the context.
   * @param ctx The context of the service to generate, including its configuration and the generated models.
   * @returns The result of the service, or a promise that resolves to it.
   */
  generate(ctx: Context): MaybePromise<TOutput>;
}

/**
 * The default Angular service generator. It writes the response models of an OpenAPI service and the Angular service
 * class with one method per endpoint.
 *
 * The response models are written to `{outputDir}/{responseModelsDir}`, one file per service. Each endpoint gets a
 * `{Method}ApiResponse` type that lists its possible responses. The service class is written to
 * `{outputDir}/{servicesDir}`, one file per service, together with a `{Method}_Params` type for each endpoint that has
 * parameters or a request body.
 *
 * If `clientStyle` is not `classes`, each endpoint is written as a function of its own to
 * `{outputDir}/{operationsDir}/{service}/{endpoint}.ts`, together with its exported `{Method}_Params` type. An endpoint
 * of several services is written once, under the first of them in `ctx.data.services`. With `functions-and-classes` the service class is
 * kept as a deprecated wrapper that delegates to the functions; with `functions` no service class is written.
 *
 * The result contains the file path and class name of the service, the response models and the functions keyed by
 * endpoint ID. The services generator publishes it as `typescript.services[serviceId]`.
 */
export class DefaultTypeScriptAngularServiceGenerator
  extends TypeScriptFileGenerator<Context, Output>
  implements TypeScriptAngularServiceGenerator
{
  /**
   * Generates the response models and the service class of the service in the context.
   * @param ctx The context of the service to generate, including its configuration and the generated models.
   * @returns The result of the service, including its file path, class name and response models.
   */
  public generate(ctx: Context): MaybePromise<Output> {
    const responseModels = this.generateResponseModels(ctx);
    const operations = ctx.config.clientStyle === 'classes' ? {} : this.generateOperations(ctx);
    if (ctx.config.clientStyle === 'functions') {
      return { responseModels, operations };
    }

    const filePath = this.getServiceFilePath(ctx);
    const name = this.getServiceClassName(ctx);

    TypeScriptFileBuilder.generate({
      logName: `service ${name}`,
      filePath,
      options: ctx.config,
      generator: (b) => {
        if (ctx.config.clientStyle === 'classes') {
          this.logEndpoints(ctx);
        }
        b.append(this.getServiceFileContent(ctx));
      },
    });

    return {
      filePath,
      component: name,
      responseModels,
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

  protected generateOperations(ctx: Context): Record<string, TypeScriptExportOutput> {
    this.logEndpoints(ctx);
    const result: Record<string, TypeScriptExportOutput> = {};
    for (const endpoint of ctx.service.endpoints) {
      if (this.getOperationOwnerService(ctx, endpoint).id !== ctx.service.id) continue;
      const filePath = this.getOperationFilePath(ctx, endpoint);
      const name = this.getOperationFunctionName(ctx, endpoint);
      TypeScriptFileBuilder.generate({
        logName: `operation ${name}`,
        filePath,
        options: ctx.config,
        generator: (b) => b.append(this.getOperationFileContent(ctx, endpoint)),
      });
      result[endpoint.id] = { component: name, filePath };
    }
    return result;
  }

  protected getOperationFileContent(ctx: Context, endpoint: ApiEndpoint): AppendValueGroup<Builder> {
    const code = appendValueGroup<Builder>([], '\n');
    if (this.hasEndpointParams(ctx, endpoint)) {
      const paramsType = this.getEndpointParamsType(ctx, endpoint);
      paramsType.export = true;
      code.values.push(paramsType);
    }
    code.values.push(this.getOperationFunction(ctx, endpoint));
    return code;
  }

  protected getOperationFunction(ctx: Context, endpoint: ApiEndpoint): ts.Function<Builder> {
    return ts.function<Builder>(this.getOperationFunctionName(ctx, endpoint), {
      export: true,
      doc: this.getEndpointDoc(ctx, endpoint),
      parameters: [
        ts.parameter('client', { type: ctx.refs.apiClient() }),
        ...this.getEndpointParameters(ctx, endpoint),
      ],
      returnType: this.getEndpointReturnType(ctx, endpoint),
      body: this.getEndpointRequestBody(ctx, endpoint, {
        rootUrl: 'client.rootUrl',
        path: ts.string<Builder>(endpoint.path),
        http: 'client.http',
      }),
    });
  }

  // #region Response Model
  protected generateResponseModels(ctx: Context): Record<string, TypeScriptExportOutput> {
    const result: Record<string, TypeScriptExportOutput> = {};
    const filePath = this.getResponseModelFilePath(ctx);
    const builder = new TypeScriptFileBuilder(filePath, ctx.config);

    for (const endpoint of ctx.service.endpoints) {
      const name = this.getResponseModelName(ctx, endpoint);
      builder.appendLine(this.getResponseModelFileContent(ctx, endpoint));
      result[endpoint.id] = { component: name, filePath };
    }

    builder.writeToFile();
    return result;
  }

  protected getResponseModelFileContent(ctx: Context, endpoint: ApiEndpoint): AppendValueGroup<Builder> {
    const result = appendValueGroup<Builder>([]);
    const statusCodes = this.getEndpointStatusCodes(ctx, endpoint);
    let statusCodeType: ts.Reference<Builder>;

    const statusCodesTypeName = toCasing(`${endpoint.name}_StatusCodes`, ctx.config.typeNameCasing);
    result.values.push(ts.typeAlias(statusCodesTypeName, ts.unionType(Object.keys(statusCodes))));
    if (ctx.config.strictResponseTypes) {
      statusCodeType = ts.reference(statusCodesTypeName);
    } else {
      statusCodeType = ctx.refs.httpStatusCode();
    }

    result.values.push(
      ts.typeAlias(
        this.getResponseModelName(ctx, endpoint),
        ts.intersectionType([
          ts.unionType([
            ...Object.entries(statusCodes).map(([key, value]) => {
              const isSuccess = key.startsWith('2');
              return ts.intersectionType<Builder>([
                isSuccess
                  ? ts.refs.angular.httpResponse([value.type])
                  : ts.refs.omit([ts.refs.angular.httpErrorResponse(), ts.string('error')]),
                ts.objectType({
                  members: [
                    isSuccess ? null : ts.property('error', { type: ts.unionType([value.type, ts.refs.null_()]) }),
                    ts.property('status', { type: key }),
                    ts.property('ok', { type: isSuccess ? 'true' : 'false' }),
                  ],
                }),
              ]);
            }),
            !ctx.config.strictResponseTypes
              ? ts.intersectionType([
                  ts.refs.angular.httpResponse([this.getAnyType(ctx)]),
                  ts.objectType({
                    members: [
                      ts.property('status', {
                        type: ts.refs.exclude([ctx.refs.httpStatusCode(), ts.reference(statusCodesTypeName)]),
                      }),
                    ],
                  }),
                ])
              : null,
          ]),
          ts.objectType({ members: [ts.property('status', { type: 'TStatus' })] }),
        ]),
        {
          doc: ts.doc({
            description: `Response model for operation ${this.getEndpointMethodName(ctx, endpoint)}`,
            tags: [endpoint.deprecated ? ts.docTag('deprecated') : null],
          }),
          export: true,
          generics: [
            ts.genericParameter('TStatus', {
              constraint: statusCodeType,
              default: statusCodeType,
            }),
          ],
        },
      ),
    );

    return result;
  }

  protected getEndpointStatusCodes(
    ctx: Context,
    endpoint: ApiEndpoint,
  ): Record<number, { parser: 'text' | 'json'; type: ts.Type<Builder> }> {
    return Object.fromEntries([
      ...Object.entries(ctx.config.defaultStatusCodeResponseTypes).map(([key, value]) => [
        key,
        {
          parser: value?.parser ?? 'text',
          type:
            typeof value?.type === 'function'
              ? this.getSchemaType(ctx, value.type(ctx.data.schemas))
              : (value ?? this.getAnyType(ctx)),
        },
      ]),
      ...endpoint.responses
        .filter((x) => x.statusCode)
        .map((x) => [
          x.statusCode,
          {
            parser: this.contentTypeToResponseType(x.contentOptions[0]?.type),
            type: this.getSchemaType(ctx, x.contentOptions[0]?.schema, this.getAnyType(ctx)),
          },
        ]),
    ]);
  }
  // #endregion

  protected getServiceFileContent(ctx: Context): AppendValueGroup<Builder> {
    const code = appendValueGroup<Builder>([], '\n');
    if (ctx.config.clientStyle === 'classes') {
      for (const endpoint of ctx.service.endpoints) {
        if (endpoint.parameters.length > 0 || endpoint.requestBody !== undefined) {
          code.values.push(this.getEndpointParamsType(ctx, endpoint));
        }
      }
    }
    code.values.push(this.getClass(ctx));
    return code;
  }

  protected getEndpointParamsType(ctx: Context, endpoint: ApiEndpoint): ts.TypeAlias<Builder> {
    const type = ts.objectType<Builder>();

    for (const parameter of endpoint.parameters) {
      const schema = parameter.schema;
      type.members.push(
        ts.property(toCasing(parameter.name, ctx.config.propertyNameCasing), {
          doc: ts.doc({
            description: this.getDocDescription(ctx, parameter),
            tags: [parameter.deprecated ? ts.docTag('deprecated') : null],
          }),
          type: schema ? (b) => b.appendModelUsage(ctx.input.typescript.models[schema.id]) : this.getAnyType(ctx),
          optional: !parameter.required,
        }),
      );
    }

    if (endpoint.requestBody !== undefined) {
      const body = endpoint.requestBody;
      const schema = body.content[0].schema;
      type.members.push(
        ts.property('body', {
          doc: ts.doc({ description: this.getDocDescription(ctx, body) }),
          type: schema ? (b) => b.appendModelUsage(ctx.input.typescript.models[schema.id]) : this.getAnyType(ctx),
          optional: !body.required,
        }),
      );
    }

    return ts.typeAlias(this.getEndpointParamsTypeName(ctx, endpoint), type, {
      doc: ts.doc({ description: `Parameters for operation ${this.getEndpointMethodName(ctx, endpoint)}` }),
    });
  }

  protected getClass(ctx: Context): ts.Class<Builder> {
    const isWrapper = ctx.config.clientStyle !== 'classes';
    return ts.class<Builder>(this.getServiceClassName(ctx), {
      doc: ts.doc({
        description: ctx.service.description,
        tags: [
          isWrapper
            ? ts.docTag('deprecated', this.getWrapperDeprecationText(ctx))
            : ctx.service.endpoints.length === 0 || ctx.service.endpoints.some((x) => !x.deprecated)
              ? null
              : ts.docTag('deprecated'),
        ],
      }),
      decorators: [
        ts.decorator(
          ts.refs.angular.injectable(),
          ctx.config.provideKind === 'root' || isWrapper ? [ts.toNode({ providedIn: 'root' })] : [],
        ),
      ],
      export: true,
      extends: ctx.refs.apiBaseService(),
      members: [
        ...(isWrapper
          ? []
          : ctx.service.endpoints.map((e) =>
              ts.property(this.getEndpointPathPropertyName(ctx, e), {
                accessModifier: 'private',
                static: true,
                readonly: true,
                value: ts.string(e.path),
              }),
            )),
        ...ctx.service.endpoints.map((e) =>
          isWrapper ? this.getEndpointWrapperMethod(ctx, e) : this.getEndpointMethod(ctx, e),
        ),
      ],
    });
  }

  protected getWrapperDeprecationText(ctx: Context): string {
    const example = ctx.service.endpoints[0];
    return (
      'Use the endpoint functions instead' +
      (example ? ` (e.g. \`${this.getEndpointMethodName(ctx, example)}\`)` : '') +
      ` with \`${ctx.refs.injectApiClient.refName}()\`.`
    );
  }

  protected getEndpointWrapperMethod(ctx: Context, endpoint: ApiEndpoint): ts.Method<Builder> {
    const fn = ts.reference<Builder>(
      this.getOperationFunctionName(ctx, endpoint),
      this.getOperationFilePath(ctx, endpoint),
    );
    return ts.method<Builder>(this.getEndpointMethodName(ctx, endpoint), {
      accessModifier: 'public',
      parameters: this.getEndpointParameters(ctx, endpoint, this.getOperationFilePath(ctx, endpoint)),
      doc: this.getEndpointDoc(ctx, endpoint),
      returnType: this.getEndpointReturnType(ctx, endpoint),
      body: s<Builder>`return ${fn}(${ctx.refs.createApiClient()}(this.http, () => this.rootUrl), ${
        this.hasEndpointParams(ctx, endpoint) ? 'params, ' : ''
      }context);`,
    });
  }

  protected getEndpointMethod(ctx: Context, endpoint: ApiEndpoint): ts.Method<Builder> {
    return ts.method<Builder>(this.getEndpointMethodName(ctx, endpoint), {
      accessModifier: 'public',
      parameters: this.getEndpointParameters(ctx, endpoint),
      doc: this.getEndpointDoc(ctx, endpoint),
      returnType: this.getEndpointReturnType(ctx, endpoint),
      body: this.getEndpointRequestBody(ctx, endpoint, {
        rootUrl: 'this.rootUrl',
        path: `${this.getServiceClassName(ctx)}.${this.getEndpointPathPropertyName(ctx, endpoint)}`,
        http: 'this.http',
      }),
    });
  }

  /**
   * @param paramsTypeFilePath The file to import the params type from, or nullish if it is declared in the same file.
   */
  protected getEndpointParameters(
    ctx: Context,
    endpoint: ApiEndpoint,
    paramsTypeFilePath?: Nullable<string>,
  ): ts.Parameter<Builder>[] {
    const paramsOptional = !endpoint.parameters.some((p) => p.required) && !endpoint.requestBody?.required;
    return [
      ...(this.hasEndpointParams(ctx, endpoint)
        ? [
            ts.parameter<Builder>('params', {
              optional: paramsOptional,
              type: ts.reference(this.getEndpointParamsTypeName(ctx, endpoint), paramsTypeFilePath, {
                importType: 'type-import',
              }),
            }),
          ]
        : []),
      ts.parameter<Builder>('context', { optional: true, type: ts.refs.angular.httpContext() }),
    ];
  }

  protected getEndpointDoc(ctx: Context, endpoint: ApiEndpoint): ts.Doc<Builder> {
    return ts.doc({
      description: this.getDocDescription(ctx, endpoint),
      tags: [endpoint.deprecated ? ts.docTag('deprecated') : null],
    });
  }

  protected getEndpointResponseModelType(ctx: Context, endpoint: ApiEndpoint): ts.Reference<Builder> {
    return ts.reference(this.getResponseModelName(ctx, endpoint), this.getResponseModelFilePath(ctx), {
      importType: 'type-import',
    });
  }

  protected getEndpointReturnType(ctx: Context, endpoint: ApiEndpoint): ts.Type<Builder> {
    return ctx.refs.abortablePromise([this.getEndpointResponseModelType(ctx, endpoint)]);
  }

  /**
   * Builds the statements that send the request of an endpoint and return its response.
   * @param target The expressions for the root URL, the endpoint path and the `HttpClient`.
   */
  protected getEndpointRequestBody(
    ctx: Context,
    endpoint: ApiEndpoint,
    target: { rootUrl: string; path: AppendValue<Builder>; http: string },
  ): AppendValueGroup<Builder> {
    const hasParams = this.hasEndpointParams(ctx, endpoint);
    const paramsOptional = !endpoint.parameters.some((p) => p.required) && !endpoint.requestBody?.required;
    const responseModelType = this.getEndpointResponseModelType(ctx, endpoint);
    const accept = this.getEndpointSuccessResponseType(ctx, endpoint);
    const responseType = this.contentTypeToResponseType(accept);
    return appendValueGroup(
      [
        s`const rb = new ${ctx.refs.requestBuilder()}(${target.rootUrl}, ${target.path}, '${endpoint.method}');`,
        hasParams
          ? (b) =>
              b.appendIf(paramsOptional, 'if (params) ').parenthesizeIf(
                paramsOptional,
                '{}',
                appendValueGroup(
                  [
                    ...endpoint.parameters
                      .filter((p) => p.target === 'path' || p.target === 'query' || p.target === 'header')
                      .map((p) => {
                        const options = ts.object({
                          members: [
                            p.style !== undefined ? ts.property('style', { value: ts.string(p.style) }) : null,
                            p.explode !== undefined ? ts.property('explode', { value: ts.toNode(p.explode) }) : null,
                          ],
                        });
                        return s<Builder>`rb.${p.target}(${ts.string(p.name)}, params.${toCasing(
                          p.name,
                          ctx.config.propertyNameCasing,
                        )}, ${options});`;
                      }),
                    endpoint.requestBody
                      ? s`rb.body(params.body, ${ts.string(this.getEndpointRequestContentType(ctx, endpoint))});`
                      : null,
                  ],
                  '\n',
                ),
                { multiline: true },
              )
          : null,
        '',
        s`return ${ctx.refs.waitForResponse([responseModelType])}(${s.indent`
            ${target.http}.request(rb.build({${s.indent`
              responseType: ${ts.string(responseType)},
              accept: ${ts.string(accept)},
              context,`}
            })),
            {${s.indent`
              errorResponseTypes: ${ts.object({
                members: Object.entries(this.getEndpointStatusCodes(ctx, endpoint))
                  .filter(([key]) => !key.startsWith('2'))
                  .map(([key, value]) => {
                    return ts.property(key, { value: ts.string(value.parser) });
                  }),
              })}`}
            }`}
          )`,
      ],
      '\n',
    );
  }

  protected getDocDescription<T>(
    ctx: Context,
    component: ApiComponent<T> & { description?: string },
  ): BasicAppendValue<Builder> {
    const docSegments = [component.description?.trim()];

    if (ctx.config.includeSourceInDocs) {
      docSegments.push(getSourceDocLine(component));
    }

    return docSegments.filter(notNullish).join('\n\n');
  }

  protected getEndpointRequestContentType(ctx: Context, endpoint: ApiEndpoint): string {
    return ctx.config.defaultRequestContentType ?? endpoint?.requestBody?.content[0].type ?? 'application/json';
  }

  protected getEndpointSuccessResponseType(ctx: Context, endpoint: ApiEndpoint): string {
    const response = this.getEndpointSuccessResponse(ctx, endpoint);
    if (!response) return '*/*';

    if (!ctx.config.defaultSuccessResponseContentType) return response.contentOptions[0]?.type ?? '*/*';

    return (
      response.contentOptions.find((x) => x.type === ctx.config.defaultSuccessResponseContentType)?.type ??
      response.contentOptions[0]?.type ??
      '*/*'
    );
  }

  protected getEndpointSuccessResponse(_ctx: Context, endpoint: ApiEndpoint): ApiResponse | undefined {
    return (
      endpoint.responses.find((x) => x.statusCode && x.statusCode >= 200 && x.statusCode < 300) ??
      endpoint.responses.find((x) => x.statusCode === undefined)
    );
  }

  protected getServiceClassName(ctx: Context): string {
    return toCasing(ctx.service.name + '_Service', ctx.config.typeNameCasing);
  }

  protected getResponseModelName(ctx: Context, endpoint: ApiEndpoint): string {
    return toCasing(`${this.getEndpointMethodName(ctx, endpoint)}ApiResponse`, ctx.config.typeNameCasing);
  }

  protected getEndpointParamsTypeName(ctx: Context, endpoint: ApiEndpoint): string {
    return toCasing(this.getEndpointMethodName(ctx, endpoint) + '_Params', ctx.config.typeNameCasing);
  }

  protected getEndpointPathPropertyName(ctx: Context, endpoint: ApiEndpoint): string {
    return toCasing(this.getEndpointMethodName(ctx, endpoint) + '_Path', ctx.config.constantNameCasing);
  }

  /**
   * Gets the name of the function of an endpoint. Unlike a method name, it must not be a reserved word.
   */
  protected getOperationFunctionName(ctx: Context, endpoint: ApiEndpoint): string {
    return toTypeScriptIdentifier(this.getEndpointMethodName(ctx, endpoint));
  }

  protected getEndpointMethodName(ctx: Context, endpoint: ApiEndpoint): string {
    return toCasing(endpoint.name, ctx.config.functionNameCasing);
  }

  protected getServiceFilePath(ctx: Context): string {
    return resolve(
      ctx.config.outputDir,
      ctx.config.servicesDir,
      `${toCasing(ctx.service.name, ctx.config.serviceFileNameCasing ?? ctx.config.fileNameCasing)}.ts`,
    );
  }

  /**
   * Gets the service whose directory holds the function of an endpoint. An endpoint with several tags belongs to
   * several services, but its function is generated only once, for the first of them in `ctx.data.services`.
   */
  protected getOperationOwnerService(ctx: Context, endpoint: ApiEndpoint): ApiService {
    return ctx.data.services.find((s) => s.endpoints.some((e) => e.id === endpoint.id)) ?? ctx.service;
  }

  protected getOperationFilePath(ctx: Context, endpoint: ApiEndpoint): string {
    return resolve(
      ctx.config.outputDir,
      ctx.config.operationsDir,
      toCasing(this.getOperationOwnerService(ctx, endpoint).name, ctx.config.fileNameCasing),
      `${toCasing(endpoint.name, ctx.config.fileNameCasing)}.ts`,
    );
  }

  protected getResponseModelFilePath(ctx: Context): string {
    return resolve(
      ctx.config.outputDir,
      ctx.config.responseModelsDir,
      `${toCasing(ctx.service.name, ctx.config.responseModelFileNameCasing ?? ctx.config.fileNameCasing)}.ts`,
    );
  }

  protected hasEndpointParams(_ctx: Context, endpoint: ApiEndpoint): boolean {
    return endpoint.parameters.length > 0 || endpoint.requestBody !== undefined;
  }

  protected getSchemaType(ctx: Context, schema: ApiSchema | undefined, fallback?: ts.Type<Builder>): ts.Type<Builder> {
    const output = schema && ctx.input.typescript.models[schema.id];
    if (!output) return fallback ?? this.getAnyType(ctx);
    return (b) => b.appendModelUsage(output);
  }

  private contentTypeToResponseType(contentType: Nullable<string>): 'text' | 'json' {
    return contentType?.includes('json') ? 'json' : 'text';
  }
}
