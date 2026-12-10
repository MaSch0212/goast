#nullable enable

using Goast.Server;
using Microsoft.AspNetCore.Http;

namespace OpenApi.Generated.FastEndpoints;

/// <summary>Answers a request the generated code cannot bind with the problem of <see cref="GoastProblem"/>.</summary>
public static partial class ApiRequestSupport
{
    static partial void CreateErrorBody(HttpContext context, ApiRequestException exception, ref object? body)
    {
        body = GoastProblem.Create(context, exception.Message, exception.StatusCode, exception.ValidationErrors);
    }
}
