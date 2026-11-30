/**
 * Question 7: Search Courses Feature
 * Demonstrates jQuery real-time keyup filtering, text highlighting, visibility toggling, and counters.
 */

$(document).ready(function () {
  initCourseSearch();
});

function initCourseSearch() {
  const $cards = $('.course-card');
  const totalCourses = $cards.length;
  const $searchInput = $('#courseSearchInput');
  const $visibleCount = $('#visibleCount');
  const $keywordText = $('#filterKeywordText');
  const $noResults = $('#noResults');

  // Store original HTML of each card's title and description so we can cleanly re-highlight
  $cards.each(function () {
    const $card = $(this);
    $card.data('orig-title', $card.find('.course-title').text());
    $card.data('orig-desc', $card.find('.course-desc').text());
  });

  // 1. Real-time Search Filter on keyup
  $searchInput.on('keyup', function () {
    filterCourses($(this).val().trim());
  });

  function filterCourses(query) {
    let matchCount = 0;

    if (!query) {
      // If query is empty, show all courses and reset highlighting
      $cards.show();
      resetHighlights();
      $visibleCount.text(totalCourses);
      $keywordText.text('');
      $noResults.hide();
      return;
    }

    $keywordText.text(`Filtering by "${query}"`);
    const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');

    $cards.each(function () {
      const $card = $(this);
      const title = $card.data('orig-title');
      const desc = $card.data('orig-desc');
      const tags = $card.attr('data-tags') || '';
      const instructor = $card.find('.course-instructor').text();

      const combinedText = `${title} ${desc} ${tags} ${instructor}`.toLowerCase();

      if (combinedText.includes(query.toLowerCase())) {
        matchCount++;
        $card.show();

        // Highlight matched substrings in title and desc
        const highlightedTitle = title.replace(regex, '<span class="highlight-match">$1</span>');
        const highlightedDesc = desc.replace(regex, '<span class="highlight-match">$1</span>');

        $card.find('.course-title').html(highlightedTitle);
        $card.find('.course-desc').html(highlightedDesc);

        // Apply a subtle border color using .css() to indicate match
        $card.css('border-color', '#4361ee');
      } else {
        $card.hide();
        $card.css('border-color', '');
      }
    });

    // Update count display
    $visibleCount.text(matchCount);

    // Show or hide "No Results" message
    if (matchCount === 0) {
      $noResults.show();
    } else {
      $noResults.hide();
    }
  }

  // 2. Clear Search Button
  $('#btnClearSearch').on('click', function () {
    $searchInput.val('');
    filterCourses('');
    $searchInput.focus();
  });

  function resetHighlights() {
    $cards.each(function () {
      const $card = $(this);
      $card.find('.course-title').text($card.data('orig-title'));
      $card.find('.course-desc').text($card.data('orig-desc'));
      $card.css('border-color', '');
    });
  }

  function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initCourseSearch };
}
