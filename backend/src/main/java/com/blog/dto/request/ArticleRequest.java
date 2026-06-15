
package com.blog.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ArticleRequest {

    @NotBlank(message = "标题不能为空")
    private String title;

    private String content;

    private String summary;

    private String coverImage;

    private Long categoryId;

    private Boolean published = false;
}
