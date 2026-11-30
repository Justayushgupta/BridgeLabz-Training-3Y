/**
 * Question 8: Dynamic Blog Post Manager
 * Demonstrates jQuery DOM manipulation: .append(), .prepend(), .remove(), .before(), .after(), and dynamic styling.
 */

$(document).ready(function () {
  initBlogManager();
});

function initBlogManager() {
  const $feed = $('#blogFeed');
  let postCounter = 4;

  // Helper function to build post HTML
  function createPostTemplate(id, title, body, isFeatured = false) {
    const featuredClass = isFeatured ? ' featured' : '';
    const badgeHtml = isFeatured ? '<span class="tag tag-featured">⭐ Featured</span>' : '';
    const timeAgo = 'Just now';

    return `
      <div class="blog-post${featuredClass}" id="post-${id}" style="display:none;">
        <div class="post-header">
          <h2 class="post-title">${title}</h2>
        </div>
        <div class="post-meta">Published by Author • ${timeAgo}</div>
        <p class="post-body">${body}</p>
        <div class="post-tags">
          ${badgeHtml}
          <span class="tag">#Topic</span>
          <span class="tag">#Tech</span>
        </div>
        <div class="post-actions">
          <button class="btn btn-outline btn-sm btn-add-tag-before">Insert Tag Before (.before())</button>
          <button class="btn btn-outline btn-sm btn-add-tag-after">Insert Tag After (.after())</button>
          <button class="btn btn-danger btn-sm btn-delete-this">Delete</button>
        </div>
      </div>
    `;
  }

  // 1. Append New Post: Inserts at the end of the feed container
  $('#btnAppendPost').on('click', function () {
    const title = $('#postTitleInput').val().trim() || `Newly Appended Technical Post #${postCounter}`;
    const body = $('#postBodyInput').val().trim() || 'This article was appended dynamically to the bottom of the feed using jQuery .append() method.';

    const newPostHtml = createPostTemplate(postCounter++, title, body, false);
    const $newElement = $(newPostHtml);

    // Using .append()
    $feed.append($newElement);
    $newElement.fadeIn(300);

    clearInputs();
  });

  // 2. Prepend Featured Post: Inserts at the very top of the feed container
  $('#btnPrependPost').on('click', function () {
    const title = $('#postTitleInput').val().trim() || `⭐ Featured Milestone Update #${postCounter}`;
    const body = $('#postBodyInput').val().trim() || 'This priority announcement was prepended to the top of the feed using jQuery .prepend() method.';

    const newPostHtml = createPostTemplate(postCounter++, title, body, true);
    const $newElement = $(newPostHtml);

    // Using .prepend()
    $feed.prepend($newElement);
    $newElement.fadeIn(300);

    clearInputs();
  });

  // 3. Remove Last Post: Removes the last item in the list
  $('#btnRemoveLastPost').on('click', function () {
    const $lastPost = $feed.children('.blog-post').last();
    if ($lastPost.length > 0) {
      $lastPost.fadeOut(250, function () {
        // Using .remove()
        $(this).remove();
      });
    } else {
      alert('No more posts to remove.');
    }
  });

  // Delete specific post delegation
  $feed.on('click', '.btn-delete-this', function () {
    const $post = $(this).closest('.blog-post');
    $post.fadeOut(250, function () {
      $(this).remove();
    });
  });

  // 4. Tag Manipulation using .before() and .after()
  $feed.on('click', '.btn-add-tag-before', function () {
    const $tagsContainer = $(this).closest('.blog-post').find('.post-tags');
    const $firstTag = $tagsContainer.find('.tag').first();

    const $newTag = $('<span class="tag tag-inserted-before">« Prepended Tag</span>');
    // Using .before() to place new element before the first tag
    $firstTag.before($newTag);
  });

  $feed.on('click', '.btn-add-tag-after', function () {
    const $tagsContainer = $(this).closest('.blog-post').find('.post-tags');
    const $lastTag = $tagsContainer.find('.tag').last();

    const $newTag = $('<span class="tag tag-inserted-after">Appended Tag »</span>');
    // Using .after() to place new element after the last tag
    $lastTag.after($newTag);
  });

  // Bulk add tags button
  $('#btnAddTagsEverywhere').on('click', function () {
    $('.post-tags').each(function () {
      $(this).children('.tag').first().before('<span class="tag tag-inserted-before">« New Lead</span>');
      $(this).children('.tag').last().after('<span class="tag tag-inserted-after">Trending »</span>');
    });
  });

  // 5. Dynamic Keyword Highlighting using .css() / classes
  $('#btnHighlightKeyword').on('click', function () {
    const keyword = $('#keywordFilterInput').val().trim().toLowerCase();
    clearPostHighlights();

    if (!keyword) {
      alert('Please enter a keyword to highlight.');
      return;
    }

    let matchCount = 0;
    $feed.children('.blog-post').each(function () {
      const $post = $(this);
      const text = $post.text().toLowerCase();

      if (text.includes(keyword)) {
        matchCount++;
        // Apply highlight class and custom border styling
        $post.addClass('highlighted-post');
      }
    });

    $('#highlightCountText').text(`Found ${matchCount} matching post(s).`);
  });

  $('#btnClearHighlight').on('click', function () {
    $('#keywordFilterInput').val('');
    clearPostHighlights();
    $('#highlightCountText').text('');
  });

  function clearPostHighlights() {
    $('.blog-post').removeClass('highlighted-post');
  }

  function clearInputs() {
    $('#postTitleInput').val('');
    $('#postBodyInput').val('');
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initBlogManager };
}
