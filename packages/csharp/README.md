# gOAst (@goast/csharp)

[![@goast/csharp NPM Version](https://img.shields.io/npm/v/%40goast%2Fcsharp?logo=npm&label=%40goast%2Fcsharp)](https://www.npmjs.com/package/@goast/csharp)

**gOAst** stands for **g**enerative **O**pen **A**PI **s**pecification **t**ransformer, a tool designed to transform
OpenAPI specifications into various forms with flexibility and extensibility at its core.

For more Information, please visit the [gOAst GitHub Repository](https://github.com/MaSch0212/goast/blob/main).

## Purpose 👍

The `@goast/csharp` package provides generators for [C#](https://learn.microsoft.com/dotnet/csharp/) code generation
from OpenAPI specifications. It also exposes the C# AST (`cs`) the generators are built on, so custom generators can
reuse it.

The generated code targets **.NET 10** with C# and `<Nullable>enable</Nullable>`. Models are serialized with
**System.Text.Json**. The FastEndpoints generator requires **FastEndpoints 8.3.0**.

## Installation 📦

```bash
npm install @goast/core @goast/csharp
```

## Usage Example 🚀

```typescript
import { OpenApiGenerator } from '@goast/core';
import { CSharpControllersGenerator, CSharpHttpClientsGenerator, CSharpModelsGenerator } from '@goast/csharp';

async function main() {
  await new OpenApiGenerator({ outputDir: '.api' })
    .useType(CSharpModelsGenerator)
    .useType(CSharpControllersGenerator)
    .useType(CSharpHttpClientsGenerator)
    .parseAndGenerateFromDir('.openapi');
}

main();
```

## Available Generators 📚

- [`CSharpModelsGenerator`](#csharpmodelsgenerator): Generates C# records from schemas in the OpenAPI specification(s).
- [`CSharpControllersGenerator`](#csharpcontrollersgenerator): Generates abstract ASP.NET Core controllers, one per
  service (tag), with strict result types for every endpoint.
  - Depends on the output of the `CSharpModelsGenerator` generator.
- [`CSharpMinimalApisGenerator`](#csharpminimalapisgenerator): Generates abstract minimal API classes and a
  `Map<Tag>Api` extension method per service.
  - Depends on the output of the `CSharpModelsGenerator` generator.
- [`CSharpFastEndpointsGenerator`](#csharpfastendpointsgenerator): Generates abstract
  [FastEndpoints](https://fast-endpoints.com/) endpoint classes per operation, which parse the request
  themselves.
  - Depends on the output of the `CSharpModelsGenerator` generator.
- [`CSharpHttpClientsGenerator`](#csharphttpclientsgenerator): Generates typed `HttpClient` clients per service, with
  one method per operation and a registration helper.
  - Depends on the output of the `CSharpModelsGenerator` generator.

Every generator also accepts the shared options described in [Shared Options](#shared-options). Options are passed as
the second argument of `useType`, for example `.useType(CSharpModelsGenerator, { rootNamespace: 'Acme.Pets' })`.

## Shared Options

These options are available to every generator (they come from `CSharpGeneratorConfig`).

| Option                | Default               | Description                                                                                                               |
| --------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `rootNamespace`       | `'OpenApi.Generated'` | The root namespace of all generated code. Every generator appends its own `namespaceSuffix` to it.                        |
| `typeNameCasing`      | `'pascal'`            | The casing of generated type names.                                                                                       |
| `propertyNameCasing`  | `'pascal'`            | The casing of generated property names.                                                                                   |
| `parameterNameCasing` | `'camel'`             | The casing of generated parameter names.                                                                                  |
| `methodNameCasing`    | `'pascal'`            | The casing of generated method names.                                                                                     |
| `enumValueNameCasing` | `'pascal'`            | The casing of generated enum member names.                                                                                |
| `globalUsings`        | `[]`                  | Namespaces already imported project-wide (for example through `<Using Include="..." />`). No `using` is emitted for them. |
| `includeSourceInDocs` | `false`               | Whether to include the source OpenAPI document path in the generated documentation comments.                              |

Indentation is four spaces by default (`indent` from the core configuration).

### CSharpModelsGenerator

Generates records for every schema of the specification. Output: `<rootNamespace>.Models` in the `Models` directory.

| Option                    | Default                  | Description                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `namespaceSuffix`         | `'.Models'`              | The suffix appended to `rootNamespace`. Accepts a function of the schema.                                                                                                                                                                                                                                                                                                              |
| `modelsDir`               | `'Models'`               | The directory (relative to `outputDir`) the model files are written to.                                                                                                                                                                                                                                                                                                                |
| `immutableTypes`          | `true`                   | Properties are `{ get; init; }`, collections are `IReadOnlyList<T>` and `IReadOnlyDictionary<string, T>`. When `false`, properties are `{ get; set; }` and collections are `List<T>` and `Dictionary<string, T>`.                                                                                                                                                                      |
| `oneOfBehavior`           | `'treat-as-any-of'`      | `'treat-as-any-of'` or `'treat-as-all-of'`: how `oneOf` schemas are treated.                                                                                                                                                                                                                                                                                                           |
| `emptyObjectTypeBehavior` | `'generate-empty-class'` | `'use-any'` (use `JsonElement`) or `'generate-empty-class'` for `object` schemas without properties.                                                                                                                                                                                                                                                                                   |
| `addDataAnnotations`      | `true`                   | Whether to add `System.ComponentModel.DataAnnotations` attributes (`[StringLength]`, `[Range]`, ...) and implement `IValidatableObject` with the same checks, as generated code without reflection; a null item of a list or dictionary whose item schema is not nullable is a violation too. The server generators validate request bodies through it and answer violations with 400. |     |
| `typeMappings`            | `{}`                     | Schemas that stand for an existing type instead of a generated model, keyed by component name. See [Mapping schemas to existing types](#mapping-schemas-to-existing-types).                                                                                                                                                                                                            |

#### Mapping schemas to existing types

`typeMappings` declares that a schema stands for a type that already exists, so no model is generated for it. A service
answering errors with RFC 9457 problems, for example, already has ASP.NET Core's `ProblemDetails`:

```typescript
new OpenApiGenerator({ outputDir: '.api' })
  .useType(CSharpModelsGenerator, {
    typeMappings: { ProblemDetail: 'Microsoft.AspNetCore.Mvc.ProblemDetails' },
  })
  .useType(CSharpControllersGenerator);
```

No `ProblemDetail.cs` is written, and every reference to the schema uses
`global::Microsoft.AspNetCore.Mvc.ProblemDetails`: properties of other models, array items, dictionary values, and the
request and response bodies of the services generators.

- The key is the name under `components/schemas` (`definitions` in Swagger 2.0). When several specification files define
  a schema of that name, all of them are mapped. Inline schemas cannot be mapped.
- The value is a fully qualified type name, written with `global::` so it cannot clash with a type of the same name in
  another imported namespace (such as `FastEndpoints.ProblemDetails`). For a type a name cannot express, such as a
  generic type, pass a `cs.Reference` instead.
- The mapping is never inferred from a name, a shape or a media type: the existing type must match the schema on the
  wire. A key that names no component schema, or a name without a namespace, fails the generation.

Example output (`Models/Pet.cs`, shortened):

```csharp
namespace OpenApi.Generated.Models;

public sealed record Pet
{
    [JsonPropertyName("id")]
    public required string Id { get; init; }

    [JsonPropertyName("name")]
    public required string Name { get; init; }

    [JsonPropertyName("nickname")]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public string? Nickname { get; init; }

    [JsonPropertyName("status")]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public PetStatus? Status { get; init; }

    [JsonPropertyName("toys")]
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public IReadOnlyList<Toy>? Toys { get; init; }
}
```

### JSON options of the server generators

The controllers, minimal APIs and FastEndpoints generators read and write bodies with the options of a generated
`ApiJsonSupport` class: the web defaults of `System.Text.Json`, out-of-order metadata properties and
`RespectNullableAnnotations`, so a `null` for a required, non-nullable property is answered with 400. The class is
`partial`: implement `ConfigureOptions` in a partial class of the same name and namespace to add settings or converters.

```csharp
namespace OpenApi.Generated.Controllers;

public static partial class ApiJsonSupport
{
    static partial void ConfigureOptions(JsonSerializerOptions options)
    {
        options.Converters.Add(new JsonStringEnumConverter());
    }
}
```

### CSharpControllersGenerator

Generates one abstract `<Service>ControllerBase` per service, with an ASP.NET Core action for every operation. Output:
`<rootNamespace>.Controllers` in the `Controllers` directory.

| Option            | Default              | Description                                                                                                                                                                                        |
| ----------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `namespaceSuffix` | `'.Controllers'`     | The suffix appended to `rootNamespace`. Accepts a function of the service (or `null`).                                                                                                             |
| `controllersDir`  | `'Controllers'`      | The directory (relative to `outputDir`) the controller files are written to.                                                                                                                       |
| `mode`            | `'strict'`           | How responses are treated. In `strict` mode a handler returns the generated result type of its endpoint and can only produce documented responses.                                                 |
| `basePath`        | first server of spec | The base path every route of a service is placed under. A string replaces it, a `RegExp` extracts the first match, a function computes it.                                                         |
| `pathModifier`    | none                 | A `RegExp` or a function `(path, endpoint) => string` that modifies the path of an endpoint before it becomes a route.                                                                             |
| `authorization`   | `false`              | Whether to turn the `security` of an operation into authorization metadata: `true`, or a function that maps a scheme and its scopes. See [Authorization](#authorization-of-the-server-generators). |

Example: the result type and an implementation of the handler.

```csharp
// Generated: Controllers/GetPetResult.cs
public abstract record GetPetResult
{
    public static GetPetResult Ok(Pet body) => new OkResponse(body);

    public sealed record OkResponse(Pet Body) : GetPetResult;
}

// Generated: Controllers/PetsControllerBase.cs (excerpt)
[HttpGet("pets/{id}")]
[ProducesResponseType(typeof(Pet), 200, "application/json")]
public async Task<IActionResult> GetPet([FromRoute(Name = "id")] string id, CancellationToken cancellationToken) { ... }

protected abstract Task<GetPetResult> GetPetAsync(string id, CancellationToken cancellationToken);

// Your code: derive from the generated base and implement the handler.
public sealed class PetsController : PetsControllerBase
{
    protected override Task<GetPetResult> GetPetAsync(string id, CancellationToken cancellationToken) =>
        Task.FromResult(GetPetResult.Ok(new Pet { Id = id, Name = "Rex" }));
}
```

### Authorization of the server generators

With the `authorization` option of the controllers, minimal APIs and FastEndpoints generators, the `security` of an
operation (its own, or else the document's) becomes authorization metadata: `[AllowAnonymous]`/`[Authorize]` on
actions, `AllowAnonymous()`/`RequireAuthorization()` on minimal API routes and
`AllowAnonymous()`/`Policies()`/`Roles()`/`AuthSchemes()` in FastEndpoints.

- Empty security, or an empty requirement, allows anonymous access.
- With `true`, every scope of a requirement becomes a policy of the same name, and a scheme without scopes requires an
  authenticated user. The policies must be registered with the authorization services.
- A function `(scheme, scopes, endpoint) => data` maps a scheme and its scopes to policies, roles and authentication
  schemes instead.
- Alternative requirements cannot be expressed through attributes, so an operation with more than one only requires an
  authenticated user.

```typescript
.useType(CSharpControllersGenerator, {
  authorization: (scheme, scopes) =>
    scheme === 'oauth2' ? scopes.map((scope) => ({ policy: `scope:${scope}` })) : { authenticationSchemes: [scheme] },
})
```

### CSharpMinimalApisGenerator

Generates an abstract `<Service>Api` class that declares the handler methods, a static `Map<Service>Api` extension
method that registers the routes, and the result types. Every route returns a generated `IResult` (not a typed
`Results<...>`), so the response is written exactly as the contract says; the route metadata is declared with
`.Produces` and `.Accepts`. Output: `<rootNamespace>.MinimalApis` in the `MinimalApis`
directory.

| Option            | Default              | Description                                                                                                                                                                                        |
| ----------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `namespaceSuffix` | `'.MinimalApis'`     | The suffix appended to `rootNamespace`. Accepts a function of the service (or `null`).                                                                                                             |
| `minimalApisDir`  | `'MinimalApis'`      | The directory (relative to `outputDir`) the minimal API files are written to.                                                                                                                      |
| `mode`            | `'strict'`           | How responses are treated. Only `strict` exists today.                                                                                                                                             |
| `basePath`        | first server of spec | The base path every route of a service is placed under. Same semantics as for `CSharpControllersGenerator`.                                                                                        |
| `pathModifier`    | none                 | Modifies the path of an endpoint before it becomes a route. Same semantics as for `CSharpControllersGenerator`.                                                                                    |
| `authorization`   | `false`              | Whether to turn the `security` of an operation into authorization metadata: `true`, or a function that maps a scheme and its scopes. See [Authorization](#authorization-of-the-server-generators). |

### CSharpFastEndpointsGenerator

Generates one abstract FastEndpoints endpoint class per operation, and the result types. The endpoint derives from
`EndpointWithoutRequest` and has no request DTO: route, query, header, cookie and body values are parsed from the
`HttpRequest` by a generated `ApiEndpointSupport` class, so FastEndpoints' own binding and validation never run and the
wire behaviour matches the other server generators. You implement the abstract `<Operation>Async` method (not
`ExecuteAsync`, which FastEndpoints already uses). Requires FastEndpoints 8.3.0. Output: `<rootNamespace>.FastEndpoints`
in the `FastEndpoints` directory.

| Option             | Default              | Description                                                                                                                                                                                        |
| ------------------ | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `namespaceSuffix`  | `'.FastEndpoints'`   | The suffix appended to `rootNamespace`. Accepts a function of the service (or `null`).                                                                                                             |
| `fastEndpointsDir` | `'FastEndpoints'`    | The directory (relative to `outputDir`) the endpoint files are written to.                                                                                                                         |
| `mode`             | `'strict'`           | How responses are treated. Only `strict` exists today.                                                                                                                                             |
| `basePath`         | first server of spec | The base path every route of a service is placed under. Same semantics as for `CSharpControllersGenerator`.                                                                                        |
| `pathModifier`     | none                 | Modifies the path of an endpoint before it becomes a route. Same semantics as for `CSharpControllersGenerator`.                                                                                    |
| `authorization`    | `false`              | Whether to turn the `security` of an operation into authorization metadata: `true`, or a function that maps a scheme and its scopes. See [Authorization](#authorization-of-the-server-generators). |

### Request error responses of the server generators

A request the controllers, minimal APIs or FastEndpoints generators cannot bind (an unreadable body or an invalid
parameter) is answered with its status code and the error message as plain text. To answer with the error body your
specification declares instead, implement `CreateErrorBody` in a partial class `ApiRequestSupport` of the same
namespace. The body you assign is written as JSON: a `Microsoft.AspNetCore.Mvc.ProblemDetails` (or a subclass such as
`HttpValidationProblemDetails`) with the content type `application/problem+json` of RFC 9457, any other body with
`application/json`. Leaving it `null` keeps the plain-text answer.

```csharp
namespace OpenApi.Generated.Controllers;

public static partial class ApiRequestSupport
{
    static partial void CreateErrorBody(HttpContext context, ApiRequestException exception, ref object? body)
    {
        body = new ProblemDetails { Status = exception.StatusCode, Detail = exception.Message };
    }
}
```

A body that is not valid fails with every violation of the `Validate` method the models generator emits. Besides
listing them in its message, the exception carries them as `ValidationErrors`, a list of `ValidationResult`s whose
`MemberNames` are the wire paths of the invalid fields (`owner.name`, `toys[0].name`, `[0]` and `[key]` for a top-level
collection or dictionary body). For any other request error the list is empty. This turns the violations into the
`errors` of a validation problem, keyed by their wire paths:

```csharp
static partial void CreateErrorBody(HttpContext context, ApiRequestException exception, ref object? body)
{
    var errors = exception.ValidationErrors
        .SelectMany(error => error.MemberNames, (error, member) => (member, message: error.ErrorMessage ?? ""))
        .GroupBy(error => error.member, error => error.message)
        .ToDictionary(group => group.Key, group => group.ToArray());
    body = new HttpValidationProblemDetails(errors) { Status = exception.StatusCode, Detail = exception.Message };
}
```

An `errors` array of `{ fieldName, errorMessage }` objects works the same way, assigned to the `Extensions` of a
`ProblemDetails`.

### CSharpHttpClientsGenerator

Generates a typed client per service: an `I<Service>Client` interface, a `<Service>Client` class over `HttpClient`, one
method per operation, and an `Add<Service>Client` registration helper. Output: `<rootNamespace>.Clients` in the `Clients`
directory.

Only the `strict` mode exists: the first success (2xx) response defines the return type, every other status throws an
`ApiException`, and documented error responses throw a typed subclass.

| Option            | Default                           | Description                                                                                                                                               |
| ----------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `namespaceSuffix` | `'.Clients'`                      | The suffix appended to `rootNamespace`.                                                                                                                   |
| `clientsDir`      | `'Clients'`                       | The directory (relative to `outputDir`) the client files are written to.                                                                                  |
| `mode`            | `'strict'`                        | How errors are surfaced. Only `strict` exists today.                                                                                                      |
| `basePath`        | first server of spec, if absolute | The default `HttpClient.BaseAddress` the generated `Add<Service>Client` applies before the `configure` callback runs. A string, a `RegExp` or a function. |
| `pathModifier`    | none                              | A `RegExp` or a function `(path, endpoint) => string` that modifies the path of an endpoint before it is sent.                                            |

## API Documentation 📖

The API documentation can be found [here](https://github.com/MaSch0212/goast/wiki).
