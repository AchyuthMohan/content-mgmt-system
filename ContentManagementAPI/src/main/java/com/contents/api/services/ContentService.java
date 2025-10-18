package com.contents.api.services;

import com.contents.api.models.requests.AddContentRequestModel;
import com.contents.api.models.responses.AddedContentResponseModel;
import com.contents.api.models.responses.ContentModel;
import com.contents.api.models.responses.DeleteResponseModel;

import java.util.List;

public interface ContentService {
    AddedContentResponseModel addContent(AddContentRequestModel requestModel);
    List<ContentModel> getAllContents();
    AddedContentResponseModel updateContent(Integer id, AddContentRequestModel requestModel);
    DeleteResponseModel deleteContent(Integer id);
}
