
package com.blog.repository;

import com.blog.entity.Article;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ArticleRepository extends JpaRepository<Article, Long> {
    Page<Article> findByPublishedTrue(Pageable pageable);
    Page<Article> findByCategoryIdAndPublishedTrue(Long categoryId, Pageable pageable);
    Page<Article> findByAuthorId(Long authorId, Pageable pageable);
    List<Article> findTop5ByPublishedTrueOrderByCreatedAtDesc();
    Page<Article> findByTitleContainingAndPublishedTrue(String title, Pageable pageable);
}
