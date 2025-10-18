package com.contents.api.models.responses;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class AddedContentResponseModel {
    private String code;
    private String message;
}
