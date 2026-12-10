package com.openapi.generated.model

import com.fasterxml.jackson.annotation.JsonProperty
import io.swagger.v3.oas.annotations.media.Schema

data class ProblemDetail(
    @Schema
    @param:JsonProperty("type")
    @get:JsonProperty("type")
    val type: String? = null,

    @Schema
    @param:JsonProperty("title")
    @get:JsonProperty("title")
    val title: String? = null,

    @Schema
    @param:JsonProperty("status")
    @get:JsonProperty("status")
    val status: Int? = null,

    @Schema
    @param:JsonProperty("detail")
    @get:JsonProperty("detail")
    val detail: String? = null,

    @Schema
    @param:JsonProperty("instance")
    @get:JsonProperty("instance")
    val instance: String? = null
)
