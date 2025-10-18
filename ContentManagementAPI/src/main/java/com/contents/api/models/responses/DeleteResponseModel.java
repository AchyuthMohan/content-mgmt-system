package com.contents.api.models.responses;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
@Builder
public class DeleteResponseModel {
    @JsonProperty("code")
    private String code;

    @JsonProperty("message")
    private String message;
}
