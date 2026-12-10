package com.openapi.generated.api.client

import com.openapi.generated.model.ProblemDetail
import com.openapi.generated.model.Report
import org.springframework.http.HttpMethod
import org.springframework.http.MediaType
import org.springframework.web.reactive.function.client.awaitBody
import org.springframework.web.reactive.function.client.awaitExchange
import org.springframework.web.reactive.function.client.ClientResponse
import org.springframework.web.reactive.function.client.WebClient
import org.springframework.web.reactive.function.client.WebClient.RequestHeadersSpec
import org.springframework.web.util.UriComponentsBuilder

object ReportsRequests {
    suspend fun WebClient.getReport(id: String): Report {
        return this
            .getReportRequest(id)
            .retrieve()
            .awaitBody<Report>()
    }

    suspend fun <T : Any> WebClient.getReport(id: String, responseHandler: suspend (ClientResponse) -> T): T {
        return this.getReportRequest(id).awaitExchange(responseHandler)
    }

    fun getReportUri(id: String): String {
        return UriComponentsBuilder.fromPath("reports/{id}")
            .buildAndExpand(mapOf("id" to id.toString()))
            .toUriString()
    }

    fun WebClient.getReportRequest(id: String): RequestHeadersSpec<*> {
        return this.method(HttpMethod.GET)
            .uri("reports/{id}", mapOf("id" to id.toString()))
            .accept(MediaType.APPLICATION_JSON)
    }

    suspend fun WebClient.recordProblem(problemDetail: ProblemDetail): ProblemDetail {
        return this
            .recordProblemRequest(problemDetail)
            .retrieve()
            .awaitBody<ProblemDetail>()
    }

    suspend fun <T : Any> WebClient.recordProblem(problemDetail: ProblemDetail, responseHandler: suspend (ClientResponse) -> T): T {
        return this.recordProblemRequest(problemDetail).awaitExchange(responseHandler)
    }

    fun recordProblemUri(): String {
        return UriComponentsBuilder.fromPath("problems")
            .build()
            .toUriString()
    }

    fun WebClient.recordProblemRequest(problemDetail: ProblemDetail): RequestHeadersSpec<*> {
        return this.method(HttpMethod.POST)
            .uri("problems")
            .accept(MediaType.APPLICATION_JSON)
            .contentType(MediaType.parseMediaType("application/json"))
            .bodyValue(problemDetail)
    }
}
