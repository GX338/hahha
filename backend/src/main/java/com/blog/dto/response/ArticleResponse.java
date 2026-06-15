
package com.blog.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ArticleResponse {

    private Long id;
    private String title;
    private String content;
    private String summary;
    private String coverImage;
    private CategoryResponse category;
    private UserResponse author;
    private Integer views;
    private Integer likes;
    private Boolean published;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
