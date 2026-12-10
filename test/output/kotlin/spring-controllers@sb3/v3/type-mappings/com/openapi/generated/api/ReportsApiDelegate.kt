package com.openapi.generated.api

import com.openapi.generated.model.ProblemDetail
import jakarta.annotation.Generated
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.context.request.NativeWebRequest
import java.util.Optional

@Generated(value = ["com.goast.kotlin.spring-service-generator"])
interface ReportsApiDelegate {
    fun getRequest(): Optional<NativeWebRequest> = Optional.empty()

    suspend fun getReport(id: String): ResponseEntity<Any?> {
        return ResponseEntity(HttpStatus.NOT_IMPLEMENTED)
    }

    suspend fun recordProblem(problemDetail: ProblemDetail): ResponseEntity<ProblemDetail> {
        return ResponseEntity(HttpStatus.NOT_IMPLEMENTED)
    }
}
