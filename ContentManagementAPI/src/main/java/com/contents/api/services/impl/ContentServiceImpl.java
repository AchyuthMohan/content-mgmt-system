package com.contents.api.services.impl;

import com.contents.api.entities.ContentEntity;
import com.contents.api.models.requests.AddContentRequestModel;
import com.contents.api.models.responses.AddedContentResponseModel;
import com.contents.api.models.responses.ContentDataModel;
import com.contents.api.models.responses.ContentModel;
import com.contents.api.models.responses.DeleteResponseModel;
import com.contents.api.repositories.ContentRepository;
import com.contents.api.services.ContentService;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import javax.security.auth.login.LoginException;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ContentServiceImpl implements ContentService {

    private final ContentRepository contentRepository;
    private static final Logger LOGGER = LoggerFactory.getLogger(ContentServiceImpl.class);
    @Override
    public AddedContentResponseModel addContent(AddContentRequestModel requestModel) {
        // Map request model to entity
        LOGGER.info("Adding content with key: {}", requestModel.getKey());
        ContentEntity contentEntity = new ContentEntity();
        contentEntity.setKey(requestModel.getKey());
        contentEntity.setContent(requestModel.getContent());

        // Save entity to database
        ContentEntity savedEntity = contentRepository.save(contentEntity);

        // Map saved entity to response model
        AddedContentResponseModel responseModel = new AddedContentResponseModel();
        responseModel.setCode("SUCCESS");
        responseModel.setMessage("Content added with ID: " + savedEntity.getId());
        LOGGER.info("Content added successfully with ID: {}", savedEntity.getId());
        return responseModel;
    }

    @Override
    public List<ContentModel> getAllContents() {
        return contentRepository.findAll().stream().map(entity -> {
            ContentModel contentModel = new ContentModel();
            contentModel.setId(entity.getId());
            ContentDataModel contentDataModel = new ContentDataModel();
            contentDataModel.setContent(entity.getContent());
            contentDataModel.setKey(entity.getKey());
            contentModel.setData(contentDataModel);
            LOGGER.info("Retrieved content with ID: {}", entity.getId());
            return contentModel;
        }).toList();
    }

    @Override
    public AddedContentResponseModel updateContent(Integer id, AddContentRequestModel requestModel) {
        // Find the existing entity
        LOGGER.info("Updating content with ID: {}", id);
        ContentEntity contentEntity = contentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Content not found with ID: " + id));

        // Update fields if provided
        if (requestModel.getKey() != null) {
            contentEntity.setKey(requestModel.getKey());
        }
        if (requestModel.getContent() != null) {
            contentEntity.setContent(requestModel.getContent());
        }

        // Save the updated entity
        ContentEntity updatedEntity = contentRepository.save(contentEntity);

        // Map updated entity to response model
        AddedContentResponseModel responseModel = new AddedContentResponseModel();
        responseModel.setCode("SUCCESS");
        responseModel.setMessage("Content updated with ID: " + updatedEntity.getId());
        LOGGER.info("Content updated successfully with ID: {}", updatedEntity.getId());
        return responseModel;
    }

    @Override
    public DeleteResponseModel deleteContent(Integer id) {
        LOGGER.info("Deleting content with ID: {}", id);
       contentRepository.deleteById(id);
       LOGGER.info("Content deleted successfully with ID: {}", id);
       return DeleteResponseModel.builder()
               .code("SUCCESS")
               .message("Content deleted with ID: " + id)
               .build();
    }
}