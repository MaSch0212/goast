import { describe, expect, it } from 'vitest';

import { render } from './endpoint.test-utils.ts';
import { buildResponseWrapperClass } from './conversion.ts';
import {
  buildApiJsonSupportClass,
  buildApiRequestExceptionClass,
  buildApiRequestSupportClass,
  buildApiResponseSupportClass,
} from './support-classes.ts';

describe('buildApiJsonSupportClass', () => {
  const code = render(buildApiJsonSupportClass().declaration);

  it('rejects a null for a property the model declares non-nullable', () => {
    expect(code).toContain('RespectNullableAnnotations = true,');
  });

  it('is partial, with a partial method that configures the options further once they are created', () => {
    expect(code).toContain('public static partial class ApiJsonSupport');
    expect(code).toContain('static partial void ConfigureOptions(JsonSerializerOptions options);');
    expect(code).toMatch(/ConfigureOptions\(options\);\s*return options;/);
  });
});

describe('buildApiRequestSupportClass', () => {
  const code = render(buildApiRequestSupportClass().declaration);

  it('detects a request body through the body detection feature, which also knows streamed HTTP/2 bodies', () => {
    expect(code).toContain('IHttpRequestBodyDetectionFeature>()?.CanHaveBody');
  });

  it('falls back to the content length and transfer encoding where the feature is absent', () => {
    expect(code).toContain(
      '?? (request.ContentLength > 0 || request.Headers.ContainsKey(HeaderNames.TransferEncoding))',
    );
  });
});

describe('buildApiRequestExceptionClass', () => {
  const exception = buildApiRequestExceptionClass();
  const code = render(exception.declaration);

  it('exposes the violations of a body that is not valid, and an empty list for any other request error', () => {
    expect(code).toContain('IReadOnlyList<ValidationResult>? validationErrors = null)');
    expect(code).toContain('ValidationErrors = validationErrors ?? Array.Empty<ValidationResult>();');
    expect(code).toContain('public IReadOnlyList<ValidationResult> ValidationErrors { get; }');
    expect(exception.usings).toEqual(['System', 'System.Collections.Generic', 'System.ComponentModel.DataAnnotations']);
  });

  it('keeps the message, status code and inner exception of its existing constructor', () => {
    expect(code).toContain('int statusCode = 400,');
    expect(code).toContain('Exception? innerException = null,');
    expect(code).toContain(': base(message, innerException)');
  });
});

describe('buildApiRequestSupportClass validation', () => {
  const code = render(buildApiRequestSupportClass().declaration);

  it('validates a body through the IValidatableObject implementation of the models, without reflection', () => {
    expect(code).toContain('public static void Validate(object? value, bool itemsNullable = true)');
    expect(code).toContain('case IValidatableObject validatable:');
    expect(code).toContain('foreach (var result in value.Validate(new ValidationContext(value)))');
    expect(code).not.toContain('Validator.TryValidateObject');
  });

  it('validates every item of a collection or dictionary body, prefixing its member names', () => {
    expect(code).toContain('AddErrors(item, $"[{entry.Key}].", errors);');
    expect(code).toContain('case IEnumerable items and not string and not byte[]:');
    expect(code).toContain('AddErrors(validatableItem, $"[{index}].", errors);');
  });

  it('rejects a null item of a collection or dictionary body unless its items are nullable', () => {
    expect(code).toContain('CancellationToken cancellationToken, bool itemsNullable = true)');
    expect(code).toContain('else if (entry.Value is null && !itemsNullable)');
    expect(code).toContain('errors.Add(new ValidationResult("Must not be null.", new[] { $"[{entry.Key}]" }));');
    expect(code).toContain('else if (item is null && !itemsNullable)');
    expect(code).toContain('errors.Add(new ValidationResult("Must not be null.", new[] { $"[{index}]" }));');
  });

  it('throws every violation with its wire paths, and keeps them joined in the message', () => {
    expect(code).toContain('var errors = new List<ValidationResult>();');
    expect(code).toContain('members.Add(prefix + member);');
    expect(code).toContain('errors.Add(new ValidationResult(result.ErrorMessage, members));');
    expect(code).toContain(
      'messages.Add(members.Count == 0 ? $"{error.ErrorMessage}" : $"{string.Join(", ", members)}: {error.ErrorMessage}");',
    );
    expect(code).toContain(
      'throw new ApiRequestException($"The request body is not valid: {string.Join(" ", messages)}", 400, null, errors);',
    );
  });

  it('validates a JSON body and a form body after reading it', () => {
    expect(code).toContain('return Validated(BuildObject(target, fields));');
    expect(code).toContain(
      'return body is null && required ? throw new ApiRequestException("A request body is required.") : Validated(body, itemsNullable);',
    );
  });
});

describe('request error responses', () => {
  const requestSupport = render(buildApiRequestSupportClass().declaration);
  const responseSupport = render(buildApiResponseSupportClass().declaration);
  const wrapper = render(buildResponseWrapperClass('ApiActionResult', { doc: 'A result.', execute: '' }).declaration);

  it('lets a partial method supply the body a request that cannot be bound is answered with', () => {
    expect(requestSupport).toContain('public static partial class ApiRequestSupport');
    expect(requestSupport).toContain(
      'static partial void CreateErrorBody(HttpContext context, ApiRequestException exception, ref object? body);',
    );
    expect(requestSupport).toContain(
      'public static object? GetErrorBody(HttpContext context, ApiRequestException exception)',
    );
  });

  it('creates the result of a request error with the exception as its body', () => {
    expect(wrapper).toContain('public static ApiActionResult ForRequestError(ApiRequestException exception)');
    expect(wrapper).toContain('return new ApiActionResult(exception.StatusCode, null, exception);');
  });

  it('writes the supplied body as JSON, and the message as text without one', () => {
    expect(responseSupport).toContain('if (body is ApiRequestException requestException)');
    expect(responseSupport).toContain(
      'var errorBody = ApiRequestSupport.GetErrorBody(response.HttpContext, requestException);',
    );
    expect(responseSupport).toContain('null => "text/plain; charset=utf-8",');
    expect(responseSupport).toContain('_ => "application/json",');
    expect(responseSupport).toContain('body = errorBody ?? requestException.Message;');
  });

  it('writes a supplied ProblemDetails body as application/problem+json', () => {
    expect(responseSupport).toContain('ProblemDetails => "application/problem+json",');
  });
});
