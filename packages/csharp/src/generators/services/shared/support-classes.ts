import { cs } from '../../../ast/index.ts';
import type { CSharpFileBuilder } from '../../../file-builder.ts';

type Builder = CSharpFileBuilder;

/** A generated support type: its declaration and the namespaces its raw code needs `using` directives for. */
export type SupportClass = {
  /** The name of the type, which is also the name of the file. */
  name: string;
  declaration: cs.Class<Builder>;
  /** The namespaces the declaration uses. Register them on the file builder before writing the declaration. */
  usings: string[];
};

/** Removes the common indentation of a block of code and its surrounding blank lines. */
function dedent(text: string): string {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  while (lines.length > 0 && lines[0].trim() === '') lines.shift();
  while (lines.length > 0 && lines[lines.length - 1].trim() === '') lines.pop();
  const indent = Math.min(...lines.filter((x) => x.trim() !== '').map((x) => x.length - x.trimStart().length));
  return lines.map((x) => x.slice(indent)).join('\n');
}

const code = (strings: TemplateStringsArray, ...substitutions: string[]): string =>
  dedent(String.raw({ raw: strings.raw }, ...substitutions));

function supportClass(
  name: string,
  doc: string,
  usings: string[],
  members: string[],
  options: { partial?: boolean } = {},
): SupportClass {
  return {
    name,
    usings,
    declaration: cs.class<Builder>(name, {
      doc: cs.doc(doc),
      accessModifier: 'public',
      static: true,
      partial: options.partial,
      members,
    }),
  };
}

/**
 * The JSON settings all generated server code serializes and deserializes with: the web defaults of
 * `System.Text.Json`, out-of-order metadata properties (so a polymorphic body may carry its discriminator anywhere),
 * nullable annotations respected (so a `null` for a non-nullable property is rejected) and serialization through the
 * polymorphic base type of a value, so the discriminator is written. The class is partial: implementing
 * `ConfigureOptions` in a part of its own adds settings and converters.
 */
export function buildApiJsonSupportClass(name = 'ApiJsonSupport'): SupportClass {
  return supportClass(
    name,
    'The JSON settings shared by all generated server code. Implement the partial method ConfigureOptions in a partial class of the same name and namespace to change them.',
    [
      'System',
      'System.Collections.Concurrent',
      'System.IO',
      'System.Text.Json',
      'System.Text.Json.Serialization',
      'System.Threading',
      'System.Threading.Tasks',
    ],
    [
      code`
        private static readonly ConcurrentDictionary<Type, Type> SerializedTypes = new();
      `,
      code`
        /// <summary>The options every request body is deserialized and every response body is serialized with.</summary>
        public static JsonSerializerOptions Options { get; } = CreateOptions();
      `,
      code`
        private static JsonSerializerOptions CreateOptions()
        {
            var options = new JsonSerializerOptions(JsonSerializerDefaults.Web)
            {
                AllowOutOfOrderMetadataProperties = true,
                RespectNullableAnnotations = true,
            };
            ConfigureOptions(options);
            return options;
        }
      `,
      code`
        /// <summary>
        /// Configures the options further, once they are created: settings, converters and so on. Implement it in a
        /// partial class of the same name and namespace.
        /// </summary>
        static partial void ConfigureOptions(JsonSerializerOptions options);
      `,
      code`
        /// <summary>
        /// The type to serialize a value of <paramref name="type"/> as. For a subtype of a polymorphic
        /// (<c>[JsonPolymorphic]</c>) base record this is the base, because the discriminator is only written when the
        /// serialized type is the polymorphic one.
        /// </summary>
        public static Type GetSerializedType(Type type)
        {
            return SerializedTypes.GetOrAdd(type, static t =>
            {
                var result = t;
                for (var baseType = t.BaseType; baseType is not null && baseType != typeof(object); baseType = baseType.BaseType)
                {
                    if (baseType.IsDefined(typeof(JsonPolymorphicAttribute), inherit: false))
                    {
                        result = baseType;
                    }
                }

                return result;
            });
        }
      `,
      code`
        /// <summary>Serializes <paramref name="value"/> to a JSON string.</summary>
        public static string Serialize(object value)
        {
            return JsonSerializer.Serialize(value, GetSerializedType(value.GetType()), Options);
        }
      `,
      code`
        /// <summary>Serializes <paramref name="value"/> as JSON to <paramref name="utf8Json"/>.</summary>
        public static Task SerializeAsync(Stream utf8Json, object value, CancellationToken cancellationToken)
        {
            return JsonSerializer.SerializeAsync(utf8Json, value, GetSerializedType(value.GetType()), Options, cancellationToken);
        }
      `,
    ],
    { partial: true },
  );
}

/**
 * The exception the request-binding glue throws for a request it cannot bind (a value of the wrong format, a missing
 * or malformed body, an unsupported content type). Server generators answer it with its `StatusCode`.
 */
export function buildApiRequestExceptionClass(name = 'ApiRequestException'): SupportClass {
  const declaration = cs.class<Builder>(name, {
    doc: cs.doc('Signals that a request does not match the API contract and cannot be bound.'),
    accessModifier: 'public',
    sealed: true,
    extends: cs.refs.system.exception(),
    members: [
      code`
        /// <summary>Creates the exception.</summary>
        public ${name}(
            string message,
            int statusCode = 400,
            Exception? innerException = null,
            IReadOnlyList<ValidationResult>? validationErrors = null)
            : base(message, innerException)
        {
            StatusCode = statusCode;
            ValidationErrors = validationErrors ?? Array.Empty<ValidationResult>();
        }
      `,
      code`
        /// <summary>The HTTP status code the request is to be answered with.</summary>
        public int StatusCode { get; }
      `,
      code`
        /// <summary>
        /// The violations of a request body that is not valid, each with the wire paths of its members (such as
        /// <c>items[0].name</c>) as <see cref="ValidationResult.MemberNames"/>; empty for any other request error.
        /// </summary>
        public IReadOnlyList<ValidationResult> ValidationErrors { get; }
      `,
    ],
  });
  return {
    name,
    declaration,
    usings: ['System', 'System.Collections.Generic', 'System.ComponentModel.DataAnnotations'],
  };
}

/**
 * The conversions from the wire form of request parameters and bodies to typed values, which server generators call
 * where a framework's own binding cannot follow the OpenAPI style, explode and content type rules.
 */
export function buildApiRequestSupportClass(
  options: {
    name?: string;
    jsonSupportName?: string;
    exceptionName?: string;
  } = {},
): SupportClass {
  const name = options.name ?? 'ApiRequestSupport';
  const json = options.jsonSupportName ?? 'ApiJsonSupport';
  const exception = options.exceptionName ?? 'ApiRequestException';

  return supportClass(
    name,
    'Converts the wire form of request parameters and bodies to typed values.',
    [
      'System',
      'System.Collections',
      'System.Collections.Generic',
      'System.ComponentModel.DataAnnotations',
      'System.IO',
      'System.Reflection',
      'System.Text',
      'System.Text.Json',
      'System.Text.Json.Nodes',
      'System.Text.Json.Serialization',
      'System.Threading',
      'System.Threading.Tasks',
      'Microsoft.AspNetCore.Http',
      'Microsoft.AspNetCore.Http.Features',
      'Microsoft.Extensions.Primitives',
      'Microsoft.Net.Http.Headers',
    ],
    [
      code`
        /// <summary>
        /// The body to answer a request that cannot be bound with, written as JSON: the one <c>CreateErrorBody</c>
        /// supplies, or <c>null</c> to answer with the message of the exception as text.
        /// </summary>
        public static object? GetErrorBody(HttpContext context, ${exception} exception)
        {
            object? body = null;
            CreateErrorBody(context, exception, ref body);
            return body;
        }
      `,
      code`
        /// <summary>
        /// Supplies the body to answer a request that cannot be bound with, such as the error response the API declares
        /// for it. Implement it in a partial class of the same name and namespace and assign <paramref name="body"/>;
        /// left <c>null</c>, the request is answered with the message of the exception as text. A
        /// <c>Microsoft.AspNetCore.Mvc.ProblemDetails</c> is written as <c>application/problem+json</c>, any other body
        /// as <c>application/json</c>.
        /// </summary>
        static partial void CreateErrorBody(HttpContext context, ${exception} exception, ref object? body);
      `,
      code`
        /// <summary>
        /// Decodes the <c>%2F</c> that ASP.NET Core leaves encoded in the route value of a path segment (other escapes are
        /// decoded by the server already).
        /// </summary>
        public static string DecodePathSegment(string value)
        {
            return value.Replace("%2F", "/", StringComparison.OrdinalIgnoreCase);
        }
      `,
      code`
        /// <summary>
        /// Converts the wire form of a single value to <paramref name="type"/>, the way the JSON serializer would read
        /// it: enums by their wire names, dates and GUIDs in their ISO forms, objects and arrays as JSON.
        /// </summary>
        public static object? ParseValue(string? raw, Type type)
        {
            if (raw is null)
            {
                return null;
            }

            var target = Nullable.GetUnderlyingType(type) ?? type;
            if (target == typeof(string))
            {
                return raw;
            }

            try
            {
                return JsonSerializer.Deserialize(ToJsonNode(target, raw), target, ${json}.Options);
            }
            catch (Exception e) when (e is JsonException or FormatException or InvalidOperationException or NotSupportedException)
            {
                throw new ${exception}($"The value '{raw}' is not valid.", 400, e);
            }
        }
      `,
      code`
        /// <summary>
        /// Converts every value (a repeated query key, or form field) to <typeparamref name="T"/>. An optional parameter
        /// without any value is absent (<c>null</c>), a required one is an empty list.
        /// </summary>
        public static List<T>? ParseList<T>(IEnumerable<string>? values, bool required)
        {
            if (values is null)
            {
                return null;
            }

            var result = new List<T>();
            foreach (var value in values)
            {
                result.Add((T)ParseValue(value, typeof(T))!);
            }

            return result.Count == 0 && !required ? null : result;
        }
      `,
      code`
        /// <summary>Splits a single value at <paramref name="delimiter"/> and converts every part to <typeparamref name="T"/>.</summary>
        public static List<T>? ParseDelimitedList<T>(string? raw, string delimiter)
        {
            if (raw is null)
            {
                return null;
            }

            return raw.Length == 0 ? new List<T>() : ParseList<T>(raw.Split(delimiter), true);
        }
      `,
      code`
        /// <summary>Converts a path parameter in <c>label</c> or <c>matrix</c> style to a list of <typeparamref name="T"/>.</summary>
        public static List<T>? ParsePathList<T>(string? raw, string style, bool explode, string name)
        {
            return raw is null ? null : ParseList<T>(SplitPathValues(raw, style, explode, name), true);
        }
      `,
      code`
        /// <summary>Converts a path parameter in <c>label</c> or <c>matrix</c> style to <paramref name="type"/>.</summary>
        public static object? ParsePathValue(string? raw, Type type, string style, string name)
        {
            if (raw is null)
            {
                return null;
            }

            var values = SplitPathValues(raw, style, false, name);
            return values.Count == 0 ? null : ParseValue(values[0], type);
        }
      `,
      code`
        private static List<string> SplitPathValues(string raw, string style, bool explode, string name)
        {
            var result = new List<string>();
            switch (style)
            {
                case "label":
                {
                    var label = raw.StartsWith('.') ? raw[1..] : raw;
                    if (label.Length > 0)
                    {
                        result.AddRange(label.Split(explode ? "." : ","));
                    }

                    break;
                }

                case "matrix":
                {
                    var prefix = name + "=";
                    foreach (var part in raw.Split(';', StringSplitOptions.RemoveEmptyEntries))
                    {
                        var value = part.StartsWith(prefix, StringComparison.Ordinal) ? part[prefix.Length..] : part;
                        if (explode)
                        {
                            result.Add(value);
                        }
                        else if (value.Length > 0)
                        {
                            result.AddRange(value.Split(','));
                        }
                    }

                    break;
                }

                default:
                    if (raw.Length > 0)
                    {
                        result.AddRange(raw.Split(','));
                    }

                    break;
            }

            return result;
        }
      `,
      code`
        /// <summary>
        /// Assembles an object (or converts a scalar) from the query string: <c>deepObject</c> reads
        /// <c>name[property]</c> keys, an exploded form reads one key per property and any other style reads a single
        /// delimited value of alternating property names and values.
        /// </summary>
        public static object? ReadQueryObject(HttpRequest request, Type type, string name, string style, bool explode)
        {
            var target = Nullable.GetUnderlyingType(type) ?? type;
            var query = request.Query;
            if (!IsObjectType(target))
            {
                return query.TryGetValue(name, out var single) ? ParseValue(single.ToString(), type) : null;
            }

            var values = new Dictionary<string, StringValues>();
            if (style == "deepObject")
            {
                var prefix = name + "[";
                foreach (var pair in query)
                {
                    if (pair.Key.StartsWith(prefix, StringComparison.Ordinal) && pair.Key.EndsWith(']'))
                    {
                        values[pair.Key.Substring(prefix.Length, pair.Key.Length - prefix.Length - 1)] = pair.Value;
                    }
                }
            }
            else if (explode)
            {
                foreach (var pair in query)
                {
                    values[pair.Key] = pair.Value;
                }
            }
            else if (query.TryGetValue(name, out var raw))
            {
                var delimiter = style switch
                {
                    "spaceDelimited" => " ",
                    "pipeDelimited" => "|",
                    _ => ",",
                };
                var parts = raw.ToString().Split(delimiter);
                for (var i = 0; i + 1 < parts.Length; i += 2)
                {
                    values[parts[i]] = new StringValues(parts[i + 1]);
                }
            }

            return values.Count == 0 ? null : BuildObject(target, values);
        }
      `,
      code`
        /// <summary>
        /// Reads the request body as <paramref name="type"/>: JSON (also for a missing content type), a URL-encoded form,
        /// text, bytes or the raw stream, depending on the content type of the request and the type. A null item of a
        /// collection or dictionary body is a violation unless <paramref name="itemsNullable"/>.
        /// </summary>
        public static async Task<object?> ReadBodyAsync(HttpRequest request, Type type, bool required, CancellationToken cancellationToken, bool itemsNullable = true)
        {
            var hasBody = request.HttpContext.Features.Get<IHttpRequestBodyDetectionFeature>()?.CanHaveBody
                ?? (request.ContentLength > 0 || request.Headers.ContainsKey(HeaderNames.TransferEncoding));
            if (!hasBody)
            {
                return required ? throw new ${exception}("A request body is required.") : null;
            }

            var target = Nullable.GetUnderlyingType(type) ?? type;
            if (target == typeof(Stream))
            {
                return request.Body;
            }

            var mediaType = request.ContentType?.Split(';')[0].Trim().ToLowerInvariant();
            if (mediaType == "application/x-www-form-urlencoded")
            {
                var form = await request.ReadFormAsync(cancellationToken);
                var fields = new Dictionary<string, StringValues>();
                foreach (var pair in form)
                {
                    fields[pair.Key] = pair.Value;
                }

                return Validated(BuildObject(target, fields));
            }

            var isJson = string.IsNullOrEmpty(mediaType)
                || mediaType == "application/json"
                || mediaType == "text/json"
                || mediaType.EndsWith("+json", StringComparison.Ordinal);
            if (!isJson)
            {
                if (target == typeof(string))
                {
                    using var reader = new StreamReader(request.Body, Encoding.UTF8, leaveOpen: true);
                    return await reader.ReadToEndAsync(cancellationToken);
                }

                if (target == typeof(byte[]))
                {
                    using var buffer = new MemoryStream();
                    await request.Body.CopyToAsync(buffer, cancellationToken);
                    return buffer.ToArray();
                }

                if (target != typeof(JsonElement) && target != typeof(object))
                {
                    throw new ${exception}($"The content type '{request.ContentType}' is not supported.", StatusCodes.Status415UnsupportedMediaType);
                }
            }

            try
            {
                var body = await JsonSerializer.DeserializeAsync(request.Body, type, ${json}.Options, cancellationToken);
                return body is null && required ? throw new ${exception}("A request body is required.") : Validated(body, itemsNullable);
            }
            catch (JsonException e)
            {
                throw new ${exception}($"The request body is not valid: {e.Message}", 400, e);
            }
        }
      `,
      code`
        /// <summary>
        /// Validates <paramref name="value"/> through its <see cref="IValidatableObject"/> implementation, in which the
        /// generated models check their constraints without reflection, or every item of a collection or dictionary,
        /// and throws an <see cref="${exception}"/> (400) that lists every violation, named by the wire paths of its
        /// members, in its message and its <c>ValidationErrors</c>. A null item is one unless
        /// <paramref name="itemsNullable"/>.
        /// </summary>
        public static void Validate(object? value, bool itemsNullable = true)
        {
            var errors = new List<ValidationResult>();
            switch (value)
            {
                case IValidatableObject validatable:
                    AddErrors(validatable, "", errors);
                    break;
                case IDictionary dictionary:
                    foreach (DictionaryEntry entry in dictionary)
                    {
                        if (entry.Value is IValidatableObject item)
                        {
                            AddErrors(item, $"[{entry.Key}].", errors);
                        }
                        else if (entry.Value is null && !itemsNullable)
                        {
                            errors.Add(new ValidationResult("Must not be null.", new[] { $"[{entry.Key}]" }));
                        }
                    }

                    break;
                case IEnumerable items and not string and not byte[]:
                    var index = 0;
                    foreach (var item in items)
                    {
                        if (item is IValidatableObject validatableItem)
                        {
                            AddErrors(validatableItem, $"[{index}].", errors);
                        }
                        else if (item is null && !itemsNullable)
                        {
                            errors.Add(new ValidationResult("Must not be null.", new[] { $"[{index}]" }));
                        }

                        index++;
                    }

                    break;
            }

            if (errors.Count > 0)
            {
                var messages = new List<string>();
                foreach (var error in errors)
                {
                    var members = new List<string>(error.MemberNames);
                    messages.Add(members.Count == 0 ? $"{error.ErrorMessage}" : $"{string.Join(", ", members)}: {error.ErrorMessage}");
                }

                throw new ${exception}($"The request body is not valid: {string.Join(" ", messages)}", 400, null, errors);
            }
        }
      `,
      code`
        private static void AddErrors(IValidatableObject value, string prefix, List<ValidationResult> errors)
        {
            foreach (var result in value.Validate(new ValidationContext(value)))
            {
                var members = new List<string>();
                foreach (var member in result.MemberNames)
                {
                    members.Add(prefix + member);
                }

                errors.Add(new ValidationResult(result.ErrorMessage, members));
            }
        }
      `,
      code`
        private static object? Validated(object? value, bool itemsNullable = true)
        {
            Validate(value, itemsNullable);
            return value;
        }
      `,
      code`
        private static object? BuildObject(Type type, IReadOnlyDictionary<string, StringValues> values)
        {
            var node = new JsonObject();
            foreach (var property in type.GetProperties(BindingFlags.Public | BindingFlags.Instance))
            {
                var wireName = property.GetCustomAttribute<JsonPropertyNameAttribute>()?.Name ?? property.Name;
                if (!values.TryGetValue(wireName, out var raw) || raw.Count == 0)
                {
                    continue;
                }

                var itemType = GetItemType(property.PropertyType);
                if (itemType is null)
                {
                    node[wireName] = ToJsonNode(property.PropertyType, raw.ToString());
                }
                else
                {
                    var array = new JsonArray();
                    foreach (var item in raw)
                    {
                        array.Add(item is null ? null : ToJsonNode(itemType, item));
                    }

                    node[wireName] = array;
                }
            }

            try
            {
                return JsonSerializer.Deserialize(node, type, ${json}.Options);
            }
            catch (Exception e) when (e is JsonException or InvalidOperationException or NotSupportedException)
            {
                throw new ${exception}($"The value is not a valid {type.Name}: {e.Message}", 400, e);
            }
        }
      `,
      code`
        private static bool IsObjectType(Type type)
        {
            return type.IsClass && type != typeof(string) && type != typeof(Uri) && type != typeof(byte[]) && GetItemType(type) is null
                && !type.IsAbstract;
        }
      `,
      code`
        private static Type? GetItemType(Type type)
        {
            if (type == typeof(string) || type == typeof(byte[]))
            {
                return null;
            }

            if (type.IsArray)
            {
                return type.GetElementType();
            }

            if (type.IsGenericType)
            {
                var definition = type.GetGenericTypeDefinition();
                if (definition == typeof(List<>) || definition == typeof(IList<>) || definition == typeof(ICollection<>)
                    || definition == typeof(IEnumerable<>) || definition == typeof(IReadOnlyList<>)
                    || definition == typeof(IReadOnlyCollection<>))
                {
                    return type.GetGenericArguments()[0];
                }
            }

            return null;
        }
      `,
      code`
        private static JsonNode? ToJsonNode(Type type, string raw)
        {
            if (ShouldQuote(type))
            {
                return JsonValue.Create(raw);
            }

            try
            {
                return JsonNode.Parse(raw);
            }
            catch (JsonException)
            {
                return JsonValue.Create(raw);
            }
        }
      `,
      code`
        private static bool ShouldQuote(Type type)
        {
            type = Nullable.GetUnderlyingType(type) ?? type;
            if (type.IsEnum)
            {
                // Integer enums are plain numbers; string enums carry a converter attribute.
                return type.IsDefined(typeof(JsonConverterAttribute), inherit: false);
            }

            return type == typeof(string) || type == typeof(Guid) || type == typeof(DateTimeOffset) || type == typeof(DateTime)
                || type == typeof(DateOnly) || type == typeof(TimeOnly) || type == typeof(TimeSpan) || type == typeof(Uri)
                || type == typeof(byte[]);
        }
      `,
    ],
    { partial: true },
  );
}

/**
 * Writes a response from its parts: status code, headers and a body that is streamed, written as text or bytes, or
 * serialized as JSON, depending on the content type. Server generators call it from their framework's result type.
 */
export function buildApiResponseSupportClass(
  options: { name?: string; jsonSupportName?: string; requestSupportName?: string; exceptionName?: string } = {},
): SupportClass {
  const name = options.name ?? 'ApiResponseSupport';
  const json = options.jsonSupportName ?? 'ApiJsonSupport';
  const requestSupport = options.requestSupportName ?? 'ApiRequestSupport';
  const exception = options.exceptionName ?? 'ApiRequestException';

  return supportClass(
    name,
    'Writes the responses of generated server code.',
    [
      'System',
      'System.Collections',
      'System.Collections.Generic',
      'System.IO',
      'System.Text',
      'System.Text.Json',
      'System.Text.Json.Nodes',
      'System.Threading',
      'System.Threading.Tasks',
      'Microsoft.AspNetCore.Http',
      'Microsoft.AspNetCore.Mvc',
    ],
    [
      code`
        /// <summary>
        /// Writes a response. A <see cref="Stream"/> body is copied as is, a <see cref="string"/> or
        /// <see cref="byte"/> array body of a non-JSON content type is written as text or bytes, and every other body is
        /// serialized as JSON. An <see cref="${exception}"/> body is a request that cannot be bound: it is answered
        /// with the body <see cref="${requestSupport}.GetErrorBody"/> supplies, as JSON (<c>application/problem+json</c>
        /// for a <see cref="ProblemDetails"/>), or with its message as text.
        /// </summary>
        public static async Task WriteAsync(
            HttpResponse response,
            int statusCode,
            string? contentType,
            object? body,
            (string Name, object? Value)[] headers,
            CancellationToken cancellationToken)
        {
            response.StatusCode = statusCode;
            foreach (var (headerName, value) in headers)
            {
                var text = FormatHeaderValue(value);
                if (text is not null)
                {
                    response.Headers[headerName] = text;
                }
            }

            if (body is null)
            {
                return;
            }

            if (body is ${exception} requestException)
            {
                var errorBody = ${requestSupport}.GetErrorBody(response.HttpContext, requestException);
                contentType = errorBody switch
                {
                    null => "text/plain; charset=utf-8",
                    ProblemDetails => "application/problem+json",
                    _ => "application/json",
                };
                body = errorBody ?? requestException.Message;
            }

            if (contentType is not null)
            {
                response.ContentType = contentType;
            }

            var isJson = contentType is null || IsJson(contentType);
            switch (body)
            {
                case Stream stream:
                    await using (stream)
                    {
                        await stream.CopyToAsync(response.Body, cancellationToken);
                    }

                    break;
                case byte[] bytes when !isJson:
                    response.ContentLength = bytes.Length;
                    await response.Body.WriteAsync(bytes, cancellationToken);
                    break;
                case string text when !isJson:
                    var encoded = Encoding.UTF8.GetBytes(text);
                    response.ContentLength = encoded.Length;
                    await response.Body.WriteAsync(encoded, cancellationToken);
                    break;
                default:
                    await ${json}.SerializeAsync(response.Body, body, cancellationToken);
                    break;
            }
        }
      `,
      code`
        /// <summary>Whether a content type carries JSON.</summary>
        public static bool IsJson(string contentType)
        {
            var mediaType = contentType.Split(';')[0].Trim().ToLowerInvariant();
            return mediaType == "application/json" || mediaType == "text/json" || mediaType.EndsWith("+json", StringComparison.Ordinal);
        }
      `,
      code`
        /// <summary>
        /// Formats the value of a response header: strings as they are, collections comma-separated and everything else
        /// the way it is written as JSON. <c>null</c> means the header is not sent.
        /// </summary>
        public static string? FormatHeaderValue(object? value)
        {
            switch (value)
            {
                case null:
                    return null;
                case string text:
                    return text;
                case IEnumerable items:
                    var parts = new List<string>();
                    foreach (var item in items)
                    {
                        var part = FormatHeaderValue(item);
                        if (part is not null)
                        {
                            parts.Add(part);
                        }
                    }

                    return string.Join(",", parts);
                default:
                    var node = JsonSerializer.SerializeToNode(value, value.GetType(), ${json}.Options);
                    return node is JsonValue jsonValue && jsonValue.TryGetValue<string>(out var asString)
                        ? asString
                        : node?.ToJsonString();
            }
        }
      `,
    ],
  );
}
