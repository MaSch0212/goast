package com.openapi.generated.model

import com.fasterxml.jackson.annotation.JsonProperty
import io.swagger.v3.oas.annotations.media.Schema
import jakarta.validation.constraints.Max
import jakarta.validation.constraints.Min
import jakarta.validation.constraints.Pattern
import jakarta.validation.constraints.Size
import jakarta.validation.Valid

data class Constrained(
    @get:Size(min = 1, max = 10)
    @Schema(required = true)
    @param:JsonProperty("name", required = true)
    @get:JsonProperty("name", required = true)
    val name: String,

    @get:Size(min = 2)
    @Schema
    @param:JsonProperty("nickname")
    @get:JsonProperty("nickname")
    val nickname: String? = null,

    @get:Size(max = 20)
    @Schema
    @param:JsonProperty("motto")
    @get:JsonProperty("motto")
    val motto: String? = null,

    @Schema
    @param:JsonProperty("mail")
    @get:JsonProperty("mail")
    val mail: String? = null,

    @get:Pattern(regexp = "^[A-Z]{2}\"\\d+\\\\\$")
    @Schema
    @param:JsonProperty("code")
    @get:JsonProperty("code")
    val code: String? = null,

    @get:Min(value = 0)
    @get:Max(value = 100)
    @Schema
    @param:JsonProperty("count")
    @get:JsonProperty("count")
    val count: Int? = null,

    @get:Min(value = -1)
    @Schema
    @param:JsonProperty("big")
    @get:JsonProperty("big")
    val big: Long? = null,

    @get:Max(value = 2)
    @Schema
    @param:JsonProperty("ratio")
    @get:JsonProperty("ratio")
    val ratio: Double? = null,

    @get:Size(min = 1, max = 3)
    @Schema
    @param:JsonProperty("tags")
    @get:JsonProperty("tags")
    val tags: List<String>? = null,

    @field:Valid
    @Schema
    @param:JsonProperty("child")
    @get:JsonProperty("child")
    val child: Child? = null,

    @Schema
    @param:JsonProperty("children")
    @get:JsonProperty("children")
    val children: List<Child>? = null,

    @Schema
    @param:JsonProperty("grid")
    @get:JsonProperty("grid")
    val grid: List<List<Child>>? = null,

    @Schema
    @param:JsonProperty("byKey")
    @get:JsonProperty("byKey")
    val byKey: Map<String, Child>? = null,

    @field:Valid
    @Schema
    @param:JsonProperty("odd {name}")
    @get:JsonProperty("odd {name}")
    val oddName: Child? = null,

    @field:Valid
    @Schema
    @param:JsonProperty("optionalChild")
    @get:JsonProperty("optionalChild")
    val optionalChild: Child? = null
)
