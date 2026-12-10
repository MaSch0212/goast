package com.openapi.generated.api

import com.openapi.generated.model.ProblemDetail
import com.openapi.generated.model.Report
import io.swagger.v3.oas.annotations.media.Content
import io.swagger.v3.oas.annotations.media.Schema
import io.swagger.v3.oas.annotations.Operation
import io.swagger.v3.oas.annotations.Parameter
import io.swagger.v3.oas.annotations.responses.ApiResponse
import io.swagger.v3.oas.annotations.responses.ApiResponses
import jakarta.validation.Valid
import org.springframework.http.ResponseEntity
import org.springframework.util.LinkedMultiValueMap
import org.springframework.util.MultiValueMap
import org.springframework.validation.annotation.Validated
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.RequestBody
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RequestMethod

@Validated
@RequestMapping("\${api.base-path:/}")
interface ReportsApi {
    companion object {
        const val GET_REPORT_PATH = "/reports/{id}"
        const val RECORD_PROBLEM_PATH = "/problems"
    }

    fun getDelegate(): ReportsApiDelegate = object : ReportsApiDelegate {}

    fun getExceptionHandler(): ApiExceptionHandler? = null

    @Operation(operationId = "getReport", deprecated = false)
    @ApiResponses(value = [ApiResponse(responseCode = "200", description = "The report.", content = [Content(mediaType = "application/json", schema = Schema(implementation = Report::class))]), ApiResponse(responseCode = "404", description = "No report with this id.", content = [Content(mediaType = "application/problem+json", schema = Schema(implementation = ProblemDetail::class))])])
    @RequestMapping(method = [RequestMethod.GET], value = [GET_REPORT_PATH])
    suspend fun getReport(
        @Parameter(required = true)
        @PathVariable("id")
        id: String
    ): ResponseEntity<*> {
        try {
            return getDelegate().getReport(id)
        } catch (e: Throwable) {
            return getExceptionHandler()?.handleApiException(e) ?: throw e
        }
    }

    @Operation(operationId = "recordProblem", deprecated = false)
    @ApiResponses(value = [ApiResponse(responseCode = "201", description = "The recorded problem.", content = [Content(mediaType = "application/json", schema = Schema(implementation = ProblemDetail::class))]), ApiResponse(responseCode = "400", description = "The problem is invalid.", content = [Content(mediaType = "application/problem+json", schema = Schema(implementation = ProblemDetail::class))])])
    @RequestMapping(method = [RequestMethod.POST], value = [RECORD_PROBLEM_PATH], consumes = ["application/json"])
    suspend fun recordProblem(
        @Parameter(required = true)
        @Valid
        @RequestBody
        problemDetail: ProblemDetail
    ): ResponseEntity<*> {
        try {
            return getDelegate().recordProblem(problemDetail)
        } catch (e: Throwable) {
            return getExceptionHandler()?.handleApiException(e) ?: throw e
        }
    }

    /**
     * Response entity for getReport.
     */
    class GetReportResponseEntity<T : Any> private constructor(
        body: T?,
        rawStatus: Int,
        headers: MultiValueMap<String, String>? = null
    ) : ResponseEntity<T>(body, headers, rawStatus) {
        companion object {
            fun badRequest(headers: MultiValueMap<String, String>? = null) = GetReportResponseEntity<Unit>(null, 400, headers)

            fun unauthorized(headers: MultiValueMap<String, String>? = null) = GetReportResponseEntity<Unit>(null, 401, headers)

            fun forbidden(headers: MultiValueMap<String, String>? = null) = GetReportResponseEntity<Unit>(null, 403, headers)

            fun internalServerError(headers: MultiValueMap<String, String>? = null) = GetReportResponseEntity<Unit>(null, 500, headers)

            fun notImplemented(headers: MultiValueMap<String, String>? = null) = GetReportResponseEntity<Unit>(null, 501, headers)

            fun ok(body: Report, headers: MultiValueMap<String, String>? = null) = GetReportResponseEntity<Report>(body, 200, LinkedMultiValueMap<String, String>().also {
                        if (headers != null) {
                            it.putAll(headers)
                        }
                        it.addIfAbsent("Content-Type", "application/json")
                    })

            fun notFound(body: ProblemDetail, headers: MultiValueMap<String, String>? = null) = GetReportResponseEntity<ProblemDetail>(body, 404, LinkedMultiValueMap<String, String>().also {
                        if (headers != null) {
                            it.putAll(headers)
                        }
                        it.addIfAbsent("Content-Type", "application/problem+json")
                    })
        }
    }

    /**
     * Response entity for recordProblem.
     */
    class RecordProblemResponseEntity<T : Any> private constructor(
        body: T?,
        rawStatus: Int,
        headers: MultiValueMap<String, String>? = null
    ) : ResponseEntity<T>(body, headers, rawStatus) {
        companion object {
            fun badRequest(body: ProblemDetail, headers: MultiValueMap<String, String>? = null) = RecordProblemResponseEntity<ProblemDetail>(body, 400, LinkedMultiValueMap<String, String>().also {
                        if (headers != null) {
                            it.putAll(headers)
                        }
                        it.addIfAbsent("Content-Type", "application/problem+json")
                    })

            fun unauthorized(headers: MultiValueMap<String, String>? = null) = RecordProblemResponseEntity<Unit>(null, 401, headers)

            fun forbidden(headers: MultiValueMap<String, String>? = null) = RecordProblemResponseEntity<Unit>(null, 403, headers)

            fun internalServerError(headers: MultiValueMap<String, String>? = null) = RecordProblemResponseEntity<Unit>(null, 500, headers)

            fun notImplemented(headers: MultiValueMap<String, String>? = null) = RecordProblemResponseEntity<Unit>(null, 501, headers)

            fun created(body: ProblemDetail, headers: MultiValueMap<String, String>? = null) = RecordProblemResponseEntity<ProblemDetail>(body, 201, LinkedMultiValueMap<String, String>().also {
                        if (headers != null) {
                            it.putAll(headers)
                        }
                        it.addIfAbsent("Content-Type", "application/json")
                    })
        }
    }
}
