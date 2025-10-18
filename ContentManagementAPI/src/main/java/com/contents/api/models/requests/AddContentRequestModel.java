package com.contents.api.models.requests;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class AddContentRequestModel {
    @JsonProperty("key")
    private String key;

    @JsonProperty("content")
    private String content;
}
