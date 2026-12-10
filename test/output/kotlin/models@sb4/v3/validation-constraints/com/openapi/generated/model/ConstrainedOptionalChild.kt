package com.openapi.generated.model

import com.fasterxml.jackson.annotation.JsonProperty
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.Size

data class ConstrainedOptionalChild(
    @get:Size(min = 2)
    @Schema
    @param:JsonProperty("label")
    @get:JsonProperty("label")
    val label: String? = null
)
