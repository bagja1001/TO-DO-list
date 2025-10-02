document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const dateInput = document.getElementById('date-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    const noTaskMessage = document.getElementById('no-task-message');
    const deleteAllBtn = document.getElementById('delete-all-btn');

    // Fungsi untuk menampilkan atau menyembunyikan pesan "No task found"
    const updateNoTaskMessage = () => {
        if (taskList.children.length === 1 && taskList.children[0].id === 'no-task-message') {
            noTaskMessage.style.display = 'block';
        } else if (taskList.children.length === 0) {
             noTaskMessage.style.display = 'block';
        } else {
            noTaskMessage.style.display = 'none';
        }
    };

    // Fungsi untuk membuat elemen tugas baru
    const createTaskElement = (taskText, dueDate) => {
        const taskItem = document.createElement('div');
        taskItem.className = 'task-item';
        taskItem.setAttribute('data-completed', 'false');

        taskItem.innerHTML = `
            <div class="task-text">${taskText}</div>
            <div class="task-date">${dueDate || 'N/A'}</div>
            <div class="task-status">Pending</div>
            <div class="actions-group">
                <button class="action-btn complete-btn">Done</button>
                <button class="action-btn delete-btn">Delete</button>
            </div>
        `;

        // Menambahkan event listener untuk tombol "Done"
        taskItem.querySelector('.complete-btn').addEventListener('click', () => {
            taskItem.classList.toggle('completed');
            const isCompleted = taskItem.classList.contains('completed');
            taskItem.setAttribute('data-completed', isCompleted ? 'true' : 'false');
            taskItem.querySelector('.task-status').textContent = isCompleted ? 'Completed' : 'Pending';
        });

        // Menambahkan event listener untuk tombol "Delete"
        taskItem.querySelector('.delete-btn').addEventListener('click', () => {
            taskItem.remove();
            updateNoTaskMessage();
        });

        return taskItem;
    };

    // Event listener untuk tombol tambah tugas
    addTaskBtn.addEventListener('click', () => {
        const taskText = taskInput.value.trim();
        const dueDate = dateInput.value.trim();

        if (taskText !== '') {
            const newTask = createTaskElement(taskText, dueDate);
            taskList.appendChild(newTask);
            
            // Reset input fields
            taskInput.value = '';
            dateInput.value = '';

            updateNoTaskMessage();
        } else {
            alert('Please enter a task.');
        }
    });

    // Event listener untuk tombol DELETE ALL
    deleteAllBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete all tasks?')) {
            // Hapus semua elemen anak kecuali pesan 'no-task-message'
            Array.from(taskList.children).forEach(child => {
                if(child.id !== 'no-task-message') {
                    child.remove();
                }
            });
            updateNoTaskMessage();
        }
    });

    // Event listener untuk tombol FILTER (Fungsionalitas dasar)
    const filterBtn = document.getElementById('filter-btn');
    let isFiltering = false;

    filterBtn.addEventListener('click', () => {
        isFiltering = !isFiltering;
        filterBtn.textContent = isFiltering ? 'SHOW ALL' : 'FILTER';
        
        // Logika filter: Sembunyikan tugas yang sudah selesai saat dalam mode FILTER
        Array.from(taskList.children).forEach(taskItem => {
            if (taskItem.id !== 'no-task-message') {
                const isCompleted = taskItem.classList.contains('completed');
                if (isFiltering && isCompleted) {
                    taskItem.style.display = 'none';
                } else {
                    taskItem.style.display = 'grid';
                }
            }
        });
        
        // Catatan: Fungsionalitas filter yang lebih kompleks (seperti berdasarkan tanggal) memerlukan implementasi yang lebih lanjut.
    });

    // Panggil saat inisialisasi untuk memastikan pesan ditampilkan jika kosong
    updateNoTaskMessage();
});