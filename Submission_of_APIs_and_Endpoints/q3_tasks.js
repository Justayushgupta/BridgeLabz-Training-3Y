/**
 * Question 3: Task Manager With Filters
 * Demonstrates jQuery AJAX GET with query parameters, dynamic list rendering, and PATCH status toggling.
 */

const localFallbackTasks = [
  { id: 1, title: "Configure production OAuth 2.0 and JWT authentication flow", priority: "High", completed: false },
  { id: 2, title: "Refactor database query indexes for product catalog search", priority: "High", completed: true },
  { id: 3, title: "Design responsive navigation drawer for mobile viewport", priority: "Medium", completed: false },
  { id: 4, title: "Write unit tests for checkout pricing calculation service", priority: "Medium", completed: true },
  { id: 5, title: "Update API documentation on developer portal", priority: "Low", completed: false },
  { id: 6, title: "Review accessibility and color contrast compliance", priority: "Low", completed: true }
];

if (typeof $ !== 'undefined' && typeof document !== 'undefined') {
  $(document).ready(function () {
    initTaskManager();
  });
}

function initTaskManager() {
  const BASE_URL = 'http://localhost:3003/tasks';
  const $tasksList = $('#tasksList');
  const $noTasks = $('#noTasksMsg');
  const $filterSelect = $('#filterSelect');
  const $filterDisplay = $('#activeFilterDisplay');
  const $toast = $('#taskToast');

  // Load all tasks on startup
  loadTasks('all');

  // 1. Dropdown change listener to filter tasks via jQuery AJAX query parameters
  $filterSelect.on('change', function () {
    const selectedFilter = $(this).val();
    loadTasks(selectedFilter);
  });

  function loadTasks(filterParam) {
    let url = BASE_URL;
    if (filterParam !== 'all') {
      url += `?${filterParam}`;
      $filterDisplay.text(`Query: /tasks?${filterParam}`);
    } else {
      $filterDisplay.text('Query: /tasks (All)');
    }

    $tasksList.html('<div style="text-align:center; padding:20px; color:#64748b;">Loading tasks via jQuery AJAX...</div>');

    $.ajax({
      url: url,
      type: 'GET',
      dataType: 'json',
      timeout: 1500,
      success: function (tasks) {
        renderTaskList(tasks);
      },
      error: function () {
        // Fallback filter logic
        let filtered = [...localFallbackTasks];
        if (filterParam.startsWith('priority=')) {
          const pVal = filterParam.split('=')[1];
          filtered = filtered.filter(t => t.priority === pVal);
        } else if (filterParam.startsWith('completed=')) {
          const cVal = filterParam.split('=')[1] === 'true';
          filtered = filtered.filter(t => t.completed === cVal);
        }
        renderTaskList(filtered);
      }
    });
  }

  // 2. Render tasks into the list
  function renderTaskList(tasks) {
    $tasksList.empty();

    if (!tasks || tasks.length === 0) {
      $noTasks.show();
      return;
    }

    $noTasks.hide();

    tasks.forEach(task => {
      const isCompleted = task.completed;
      const completedClass = isCompleted ? ' completed' : '';
      const checkedAttr = isCompleted ? 'checked' : '';

      const taskHtml = `
        <div class="task-item${completedClass}" id="task-${task.id}">
          <input type="checkbox" class="task-checkbox" data-id="${task.id}" ${checkedAttr} title="Mark as ${isCompleted ? 'incomplete' : 'completed'}">
          <div class="task-content">
            <div class="task-title">${task.title}</div>
            <span class="priority-badge priority-${task.priority}">${task.priority} Priority</span>
          </div>
        </div>
      `;
      $tasksList.append(taskHtml);
    });
  }

  // 3. Delegate checkbox change: send PATCH request using jQuery AJAX
  $tasksList.on('change', '.task-checkbox', function () {
    const $checkbox = $(this);
    const taskId = $checkbox.attr('data-id');
    const isCompleted = $checkbox.is(':checked');
    const $card = $(`#task-${taskId}`);

    // Update UI
    if (isCompleted) {
      $card.addClass('completed');
    } else {
      $card.removeClass('completed');
    }

    // Send PATCH via jQuery AJAX
    $.ajax({
      url: `${BASE_URL}/${taskId}`,
      type: 'PATCH',
      contentType: 'application/json',
      data: JSON.stringify({ completed: isCompleted }),
      timeout: 2000,
      success: function () {
        showToast(`Task #${taskId} marked as ${isCompleted ? 'Completed' : 'Incomplete'}.`);
        // Update local cache
        const localItem = localFallbackTasks.find(t => t.id == taskId);
        if (localItem) localItem.completed = isCompleted;
      },
      error: function () {
        // Fallback update
        const localItem = localFallbackTasks.find(t => t.id == taskId);
        if (localItem) localItem.completed = isCompleted;
        showToast(`Updated local state: Task #${taskId} set to ${isCompleted ? 'Completed' : 'Incomplete'}.`);
      }
    });
  });

  function showToast(message) {
    $toast.text(message).stop(true, true).fadeIn(250);
    setTimeout(function () {
      $toast.fadeOut(300);
    }, 3000);
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initTaskManager, localFallbackTasks };
}
