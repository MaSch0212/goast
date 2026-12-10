package com.openapi.generated.model

import com.fasterxml.jackson.annotation.JsonProperty
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.Size

data class Child(
    @get:Size(min = 2)
    @Schema(required = true)
    @param:JsonProperty("label", required = true)
    @get:JsonProperty("label", required = true)
    val label: String
)
