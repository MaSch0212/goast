import { describe, expect, it } from 'vitest';

import { render } from './endpoint.test-utils.ts';
import { buildApiJsonSupportClass, buildApiRequestSupportClass } from './support-classes.ts';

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

describe('buildApiRequestSupportClass validation', () => {
  const code = render(buildApiRequestSupportClass().declaration);

  it('validates a body through the IValidatableObject implementation of the models, without reflection', () => {
    expect(code).toContain('public static void Validate(object? value)');
    expect(code).toContain('case IValidatableObject validatable:');
    expect(code).toContain('foreach (var result in value.Validate(new ValidationContext(value)))');
    expect(code).not.toContain('Validator.TryValidateObject');
  });

  it('validates every item of a collection or dictionary body, prefixing its member names', () => {
    expect(code).toContain('AddErrors(item, $"[{entry.Key}].", errors);');
    expect(code).toContain('case IEnumerable items and not string and not byte[]:');
    expect(code).toContain('AddErrors(validatableItem, $"[{index}].", errors);');
  });

  it('validates a JSON body and a form body after reading it', () => {
    expect(code).toContain('return Validated(BuildObject(target, fields));');
    expect(code).toContain(
      'return body is null && required ? throw new ApiRequestException("A request body is required.") : Validated(body);',
    );
  });
});
