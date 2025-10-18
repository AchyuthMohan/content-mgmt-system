package com.contents.api.entities;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "content_entity")
public class ContentEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(name = "content", nullable = false)
    private String content;

    @Column(name = "content_key", nullable = false)
    private String key;
}
