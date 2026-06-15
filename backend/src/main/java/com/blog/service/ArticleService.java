
package com.blog.service;

import com.blog.dto.request.ArticleRequest;
import com.blog.dto.response.ArticleResponse;
import com.blog.dto.response.CategoryResponse;
import com.blog.dto.response.PageResponse;
import com.blog.dto.response.UserResponse;
import com.blog.entity.Article;
import com.blog.entity.Category;
import com.blog.entity.User;
import com.blog.exception.BlogException;
import com.blog.repository.ArticleRepository;
import com.blog.repository.CategoryRepository;
import com.blog.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ArticleService {

    private final ArticleRepository articleRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;

    public ArticleResponse createArticle(ArticleRequest request, String username) {
        User author = userRepository.findByUsername(username)
                .orElseThrow(() -> new BlogException("用户不存在", HttpStatus.NOT_FOUND));

        Category category = null;
        if (request.getCategoryId() != null) {
            category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new BlogException("分类不存在", HttpStatus.NOT_FOUND));
        }

        Article article = Article.builder()
                .title(request.getTitle())
                .content(request.getContent())
                .summary(request.getSummary())
                .coverImage(request.getCoverImage())
                .category(category)
                .author(author)
                .published(request.getPublished())
                .build();

        Article savedArticle = articleRepository.save(article);

        return toArticleResponse(savedArticle);
    }

    public PageResponse<ArticleResponse> getPublishedArticles(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Article> articlePage = articleRepository.findByPublishedTrue(pageable);

        List<ArticleResponse> content = articlePage.getContent().stream()
                .map(this::toArticleResponse)
                .collect(Collectors.toList());

        return PageResponse.<ArticleResponse>builder()
                .content(content)
                .page(articlePage.getNumber())
                .size(articlePage.getSize())
                .totalElements(articlePage.getTotalElements())
                .totalPages(articlePage.getTotalPages())
                .build();
    }

    public ArticleResponse getArticleById(Long id) {
        Article article = articleRepository.findById(id)
                .orElseThrow(() -> new BlogException("文章不存在", HttpStatus.NOT_FOUND));

        if (!article.getPublished()) {
            throw new BlogException("文章未发布", HttpStatus.FORBIDDEN);
        }

        article.setViews(article.getViews() + 1);
        articleRepository.save(article);

        return toArticleResponse(article);
    }

    public PageResponse<ArticleResponse> getArticlesByCategory(Long categoryId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        Page<Article> articlePage = articleRepository.findByCategoryIdAndPublishedTrue(categoryId, pageable);

        List<ArticleResponse> content = articlePage.getContent().stream()
                .map(this::toArticleResponse)
                .collect(Collectors.toList());

        return PageResponse.<ArticleResponse>builder()
                .content(content)
                .page(articlePage.getNumber())
                .size(articlePage.getSize())
                .totalElements(articlePage.getTotalElements())
                .totalPages(articlePage.getTotalPages())
                .build();
    }

    public List<ArticleResponse> getLatestArticles() {
        List<Article> articles = articleRepository.findTop5ByPublishedTrueOrderByCreatedAtDesc();
        return articles.stream().map(this::toArticleResponse).collect(Collectors.toList());
    }

    public ArticleResponse updateArticle(Long id, ArticleRequest request, String username) {
        Article article = articleRepository.findById(id)
                .orElseThrow(() -> new BlogException("文章不存在", HttpStatus.NOT_FOUND));

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new BlogException("用户不存在", HttpStatus.NOT_FOUND));

        if (!article.getAuthor().getId().equals(user.getId()) && !user.getRole().equals("ADMIN")) {
            throw new BlogException("无权限修改此文章", HttpStatus.FORBIDDEN);
        }

        Category category = null;
        if (request.getCategoryId() != null) {
            category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new BlogException("分类不存在", HttpStatus.NOT_FOUND));
        }

        article.setTitle(request.getTitle());
        article.setContent(request.getContent());
        article.setSummary(request.getSummary());
        article.setCoverImage(request.getCoverImage());
        article.setCategory(category);
        article.setPublished(request.getPublished());

        Article updatedArticle = articleRepository.save(article);

        return toArticleResponse(updatedArticle);
    }

    public void deleteArticle(Long id, String username) {
        Article article = articleRepository.findById(id)
                .orElseThrow(() -> new BlogException("文章不存在", HttpStatus.NOT_FOUND));

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new BlogException("用户不存在", HttpStatus.NOT_FOUND));

        if (!article.getAuthor().getId().equals(user.getId()) && !user.getRole().equals("ADMIN")) {
            throw new BlogException("无权限删除此文章", HttpStatus.FORBIDDEN);
        }

        articleRepository.delete(article);
    }

    private ArticleResponse toArticleResponse(Article article) {
        CategoryResponse category = article.getCategory() != null ? CategoryResponse.builder()
                .id(article.getCategory().getId())
                .name(article.getCategory().getName())
                .description(article.getCategory().getDescription())
                .createdAt(article.getCategory().getCreatedAt())
                .build() : null;

        UserResponse author = UserResponse.builder()
                .id(article.getAuthor().getId())
                .username(article.getAuthor().getUsername())
                .email(article.getAuthor().getEmail())
                .avatar(article.getAuthor().getAvatar())
                .role(article.getAuthor().getRole())
                .createdAt(article.getAuthor().getCreatedAt())
                .build();

        return ArticleResponse.builder()
                .id(article.getId())
                .title(article.getTitle())
                .content(article.getContent())
                .summary(article.getSummary())
                .coverImage(article.getCoverImage())
                .category(category)
                .author(author)
                .views(article.getViews())
                .likes(article.getLikes())
                .published(article.getPublished())
                .createdAt(article.getCreatedAt())
                .updatedAt(article.getUpdatedAt())
                .build();
    }
}
