/**
 * Question 6: Event Subscription Panel
 * Demonstrates jQuery event delegation, .on(), .off(), and dynamic DOM messaging.
 */

$(document).ready(function () {
  initSubscriptionPanel();
});

function initSubscriptionPanel() {
  const $container = $('#topicsContainer');
  const $logFeed = $('#logFeed');
  let nextTopicId = 6;

  // Helper function to append message to the dynamic activity log
  function logActivity(message, type = '') {
    const timestamp = new Date().toLocaleTimeString();
    const typeClass = type ? ` ${type}-event` : '';
    const $item = $(`<div class="log-item${typeClass}"><strong>[${timestamp}]</strong> ${message}</div>`);
    $logFeed.prepend($item);
  }

  // 1. Event handler for when a notification is received by a subscribed topic
  function handleNotificationReceive(e, payload) {
    const topicName = $(this).attr('data-topic-name');
    logActivity(`📩 [Notification Delivered] "${topicName}": ${payload.message}`, 'alert');
  }

  // 2. Delegate Subscribe / Unsubscribe toggle using .on()
  $container.on('click', '.btn-toggle-sub', function () {
    const $btn = $(this);
    const $card = $btn.closest('.topic-card');
    const topicName = $card.attr('data-topic-name');
    const $badge = $card.find('.badge');

    if ($card.hasClass('subscribed')) {
      // Unsubscribe: Detach the event handler using .off()
      $card.off('notifyEvent', handleNotificationReceive);

      $card.removeClass('subscribed');
      $badge.removeClass('badge-sub').addClass('badge-unsub').text('Unsubscribed');
      $btn.removeClass('btn-success').addClass('btn-outline').text('Subscribe');

      logActivity(`❌ Unsubscribed from "${topicName}". Event listener detached via .off().`, 'unsub');
    } else {
      // Subscribe: Attach the event handler using .on()
      $card.on('notifyEvent', handleNotificationReceive);

      $card.addClass('subscribed');
      $badge.removeClass('badge-unsub').addClass('badge-sub').text('Subscribed');
      $btn.removeClass('btn-outline').addClass('btn-success').text('✓ Subscribed');

      logActivity(`✅ Subscribed to "${topicName}". Notification listener bound via .on().`, 'sub');
    }
  });

  // 3. Delegate Remove Topic: Detach .off() completely and remove DOM element
  $container.on('click', '.btn-remove-topic', function () {
    const $card = $(this).closest('.topic-card');
    const topicName = $card.attr('data-topic-name');

    // Detach all listeners using .off() before removal
    $card.off();

    $card.fadeOut(250, function () {
      $(this).remove();
      logActivity(`🗑️ Removed topic "${topicName}". All handlers detached via .off() and element removed.`, 'unsub');
    });
  });

  // 4. Dynamically add a new topic
  $('#btnAddTopic').on('click', function () {
    const $input = $('#newTopicInput');
    const topicTitle = $input.val().trim();

    if (!topicTitle) {
      alert('Please enter a valid topic name.');
      $input.focus();
      return;
    }

    const topicId = nextTopicId++;
    const newTopicHtml = `
      <div class="topic-card" data-topic-id="${topicId}" data-topic-name="${topicTitle}" style="display:none;">
        <div class="topic-info">
          <h3>${topicTitle} <span class="badge badge-unsub">Unsubscribed</span></h3>
          <p>Custom dynamically added feed topic. Subscribe to receive broadcast updates.</p>
        </div>
        <div class="topic-actions">
          <button class="btn btn-toggle-sub btn-outline">Subscribe</button>
          <button class="btn btn-danger btn-remove-topic">Remove</button>
        </div>
      </div>
    `;

    const $newElement = $(newTopicHtml);
    $container.append($newElement);
    $newElement.fadeIn(300);
    $input.val('');

    logActivity(`➕ Dynamically created new topic: "${topicTitle}". Event listeners bound with .on() delegation.`);
  });

  // Allow pressing Enter key in input
  $('#newTopicInput').on('keypress', function (e) {
    if (e.which === 13) {
      $('#btnAddTopic').trigger('click');
    }
  });

  // 5. Trigger Broadcast Event to all Subscribed Topics
  $('#btnBroadcastTest').on('click', function () {
    const $subscribedCards = $('.topic-card.subscribed');

    if ($subscribedCards.length === 0) {
      logActivity('⚠️ Broadcast failed: No topics are currently subscribed. Please subscribe to at least one topic.', 'alert');
      return;
    }

    const payload = {
      message: `System Alert at ${new Date().toLocaleTimeString()} - Platform release v3.4 is live!`
    };

    logActivity(`📢 Broadcasting event to ${$subscribedCards.length} subscribed channel(s)...`);

    // Trigger the custom event on subscribed elements
    $subscribedCards.each(function () {
      $(this).trigger('notifyEvent', [payload]);
    });
  });

  // 6. Subscribe All
  $('#btnSubscribeAll').on('click', function () {
    $('.topic-card:not(.subscribed) .btn-toggle-sub').trigger('click');
  });

  // 7. Unsubscribe All
  $('#btnUnsubscribeAll').on('click', function () {
    $('.topic-card.subscribed .btn-toggle-sub').trigger('click');
  });

  // 8. Clear log feed
  $('#btnClearLog').on('click', function () {
    $logFeed.empty();
    logActivity('Activity log cleared.');
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initSubscriptionPanel };
}
