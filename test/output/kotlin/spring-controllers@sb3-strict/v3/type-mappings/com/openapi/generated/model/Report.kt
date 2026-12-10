package com.openapi.generated.model

import com.fasterxml.jackson.annotation.JsonProperty
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.Valid

data class Report(
    @Schema(required = true)
    @param:JsonProperty("id", required = true)
    @get:JsonProperty("id", required = true)
    val id: String,

    @field:Valid
    @Schema(required = true)
    @param:JsonProperty("problem", required = true)
    @get:JsonProperty("problem", required = true)
    val problem: ProblemDetail,

    @field:Valid
    @Schema
    @param:JsonProperty("lastProblem")
    @get:JsonProperty("lastProblem")
    val lastProblem: ProblemDetail? = null,

    @Schema
    @param:JsonProperty("problems")
    @get:JsonProperty("problems")
    val problems: List<ProblemDetail>? = null,

    @Schema
    @param:JsonProperty("problemsByCode")
    @get:JsonProperty("problemsByCode")
    val problemsByCode: Map<String, ProblemDetail>? = null
)
