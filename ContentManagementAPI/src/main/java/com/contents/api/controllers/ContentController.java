package com.contents.api.controllers;

import com.contents.api.models.requests.AddContentRequestModel;
import com.contents.api.models.responses.AddedContentResponseModel;
import com.contents.api.models.responses.ContentModel;
import com.contents.api.models.responses.DeleteResponseModel;
import com.contents.api.services.ContentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/contents")
public class ContentController {

    private final ContentService contentService;

    @PostMapping
    public ResponseEntity<AddedContentResponseModel> addContent(@RequestBody AddContentRequestModel requestModel) {
        log.info("Received request to add content with key: {}", requestModel.getKey());
        AddedContentResponseModel response = contentService.addContent(requestModel);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<ContentModel>> getAllContents() {
        List<ContentModel> contents = contentService.getAllContents();
        return ResponseEntity.ok(contents);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<AddedContentResponseModel> updateContent(
            @PathVariable Integer id,
            @RequestBody AddContentRequestModel requestModel) {
        log.info("Received request to update content with ID: {}", id);
        AddedContentResponseModel response = contentService.updateContent(id, requestModel);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<DeleteResponseModel> deleteContent(@PathVariable Integer id) {
        log.info("Received request to delete content with ID: {}", id);
        DeleteResponseModel deleteResponseModel = contentService.deleteContent(id);
        return ResponseEntity.ok(deleteResponseModel);
    }
}
