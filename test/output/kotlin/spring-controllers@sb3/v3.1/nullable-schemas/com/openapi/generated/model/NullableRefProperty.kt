package com.openapi.generated.model

import com.fasterxml.jackson.annotation.JsonProperty
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.Valid

data class NullableRefProperty(
    @field:Valid
    @Schema
    @param:JsonProperty("payload")
    @get:JsonProperty("payload")
    val payload: NullableRefPayload? = null
)
