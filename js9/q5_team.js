/**
 * Question 5: Team Members Directory
 * Demonstrates jQuery DOM traversing: .children(), .parent(), .find(), .next(), and .siblings().
 */

$(document).ready(function () {
  initTeamDirectory();
});

function initTeamDirectory() {
  const $status = $('#traversalStatus');

  // 1. Click Manager: Highlights direct reports using traversal
  $('.manager-card').on('click', function (e) {
    if ($(e.target).closest('.collapse-team-btn').length > 0) return;

    const managerName = $(this).attr('data-manager');
    // Traverse from manager card to its sibling reports list
    const $reports = $(this).siblings('.reports-list').find('.employee-card');

    clearEmployeeHighlights();
    $reports.toggleClass('highlight-reports');

    $status.text(`Manager "${managerName}": Highlighted ${$reports.length} direct reports.`);
  });

  // 2. Hover Employee Summary: Shows contact info using .next()
  $('.emp-summary').hover(
    function () {
      // Traverse to the next sibling element which is .contact-info
      $(this).next('.contact-info').stop(true, true).slideDown(200);
    },
    function () {
      // Traverse to the next sibling element to hide
      $(this).next('.contact-info').stop(true, true).slideUp(200);
    }
  );

  // 3. Click Department Header: Traverse down using .children() to style all members
  $('.dept-header').on('click', function () {
    const $dept = $(this).parent('.department');
    // Using .children() on department container
    const $deptBody = $dept.children('.dept-body');
    const $allMembers = $deptBody.find('.employee-card');

    clearEmployeeHighlights();
    $allMembers.addClass('highlight-dept-members');

    const deptTitle = $(this).children('span').first().text();
    $status.text(`Traversed via .children(): Highlighted all members of ${deptTitle}.`);
  });

  // 4. Click Employee Card: Highlight siblings using .siblings()
  $('.employee-card').on('click', function (e) {
    e.stopPropagation();
    clearEmployeeHighlights();

    const empName = $(this).attr('data-name');
    $(this).addClass('selected-emp');

    // Using .siblings() to highlight all teammate siblings in the same reports list
    const $siblings = $(this).siblings('.employee-card');
    $siblings.addClass('highlight-siblings');

    $status.text(`Selected "${empName}" & highlighted ${$siblings.length} siblings via .siblings().`);
  });

  // 5. Button: Collapse/Expand team using .parent() and .find()
  $('.collapse-team-btn').on('click', function (e) {
    e.stopPropagation();
    // Using .parent() to reach .manager-card, .parent() to reach .dept-body, then .find() for .reports-list
    const $reportsList = $(this).parent().parent().find('.reports-list');

    $reportsList.stop(true, true).slideToggle(300, function () {
      const isVisible = $reportsList.is(':visible');
      $status.text(`Team visibility toggled via .parent().find(): ${isVisible ? 'Expanded' : 'Collapsed'}.`);
    });
  });

  // 6. Random selection button
  $('#btnHighlightRandomSiblings').on('click', function () {
    const $cards = $('.employee-card');
    const randomIndex = Math.floor(Math.random() * $cards.length);
    $cards.eq(randomIndex).trigger('click');
  });

  // 7. Reset all highlights
  $('#btnResetHighlights').on('click', function () {
    clearEmployeeHighlights();
    $status.text('All traversal highlights reset.');
  });

  function clearEmployeeHighlights() {
    $('.employee-card').removeClass('highlight-reports highlight-siblings highlight-dept-members selected-emp');
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initTeamDirectory };
}
