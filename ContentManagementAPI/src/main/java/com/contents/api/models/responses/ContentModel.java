package com.contents.api.models.responses;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ContentModel {
    @JsonProperty("id")
    private Integer id;

    @JsonProperty("data")
    private ContentDataModel data;
}
