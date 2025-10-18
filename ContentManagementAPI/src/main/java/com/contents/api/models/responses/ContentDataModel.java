package com.contents.api.models.responses;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ContentDataModel {
    @JsonProperty("key")
    private String key;

    @JsonProperty("content")
    private String content;
}
