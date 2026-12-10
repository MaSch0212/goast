package com.openapi.generated.api

import com.openapi.generated.api.ReportsApi.GetReportResponseEntity
import com.openapi.generated.api.ReportsApi.RecordProblemResponseEntity
import com.openapi.generated.model.ProblemDetail
import jakarta.annotation.Generated
import org.springframework.web.context.request.NativeWebRequest
import java.util.Optional

@Generated(value = ["com.goast.kotlin.spring-service-generator"])
interface ReportsApiDelegate {
    fun getRequest(): Optional<NativeWebRequest> = Optional.empty()

    suspend fun getReport(id: String): GetReportResponseEntity<*> {
        return GetReportResponseEntity.notImplemented()
    }

    suspend fun recordProblem(problemDetail: ProblemDetail): RecordProblemResponseEntity<*> {
        return RecordProblemResponseEntity.notImplemented()
    }
}
