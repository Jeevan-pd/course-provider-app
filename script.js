const coursesData = [
    {
        id: 1,
        title: "Full-Stack Web Development Masterclass",
        category: "technology",
        description: "Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB. Build real-world projects from scratch.",
        duration: "45 Hours",
        level: "Beginner to Pro",
        rating: 4.8,
        students: 12450,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d2ViJTIwZGV2ZWxvcG1lbnR8ZW58MHx8MHx8fDA%3D",
        gradient: "linear-gradient(135deg, #3b82f6, #8b5cf6)"
    },
    {
        id: 2,
        title: "Advanced System Design and Architecture",
        category: "technology",
        description: "Deep dive into microservices, scalable databases, and high-availability enterprise architectures.",
        duration: "30 Hours",
        level: "Advanced",
        rating: 4.9,
        students: 8300,
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHN5c3RlbSUyMGRlc2lnbnxlbnwwfHwwfHx8MA%3D%3D",
        gradient: "linear-gradient(135deg, #10b981, #0ea5e9)"
    },
    {
        id: 3,
        title: "UI/UX Design Mastery with Figma",
        category: "design",
        description: "Master user research, wireframing, prototyping, and modern UI design principles.",
        duration: "25 Hours",
        level: "Intermediate",
        rating: 4.7,
        students: 15200,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8dWklMjBkZXNpZ258ZW58MHx8MHx8fDA%3D",
        gradient: "linear-gradient(135deg, #ec4899, #f43f5e)"
    },
    {
        id: 4,
        title: "Digital Marketing Strategy 2026",
        category: "business",
        description: "Go to market strategies, SEO, SEM, and social media growth hacking techniques.",
        duration: "18 Hours",
        level: "Beginner",
        rating: 4.6,
        students: 9500,
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRpZ2l0YWwlMjBtYXJrZXRpbmd8ZW58MHx8MHx8fDA%3D",
        gradient: "linear-gradient(135deg, #f59e0b, #ef4444)"
    },
    {
        id: 5,
        title: "Cloud Computing AWS Certified Solutions Architect",
        category: "technology",
        description: "Prepare for the AWS SAA-C03 exam. Hands-on labs with EC2, S3, RDS, Lambda, and more.",
        duration: "65 Hours",
        level: "Intermediate",
        rating: 4.9,
        students: 42100,
        image: "https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNsb3VkfGVufDB8fDB8fHww",
        gradient: "linear-gradient(135deg, #6366f1, #d946ef)"
    },
    {
        id: 6,
        title: "Venture Capital and Startup Finance",
        category: "business",
        description: "Learn how to value startups, negotiate term sheets, and manage startup capital effectively.",
        duration: "12 Hours",
        level: "Advanced",
        rating: 4.8,
        students: 3400,
        image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZmluYW5jZXxlbnwwfHwwfHx8MA%3D%3D",
        gradient: "linear-gradient(135deg, #14b8a6, #eab308)"
    }
];

const coursesGrid = document.getElementById('coursesGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilters = document.querySelectorAll('.filter-btn');
const navLinks = document.querySelectorAll('.nav-links a');
const modal = document.getElementById('courseModal');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.querySelector('.close-modal');

let currentFilter = 'all';
let searchQuery = '';

// Icons for the cards
const clockIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`;
const barChartIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`;

function renderCourses() {
    coursesGrid.innerHTML = '';
    
    let filteredCourses = coursesData.filter(course => {
        const matchesFilter = currentFilter === 'all' || course.category === currentFilter;
        const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              course.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    if (filteredCourses.length === 0) {
        coursesGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-muted)">
                <h3>No courses found</h3>
                <p>Try adjusting your search criteria</p>
            </div>
        `;
        return;
    }

    filteredCourses.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `
            <div class="course-img" style="background: ${course.gradient}; position: relative;">
                ${course.image ? `<img src="${course.image}" alt="${course.title}" style="width:100%; height:100%; object-fit:cover; opacity: 0.9; mix-blend-mode: overlay;">` : ''}
                <div style="position: absolute; bottom: 10px; right: 10px; background: rgba(0,0,0,0.6); padding: 4px 10px; border-radius: 20px; font-size: 0.8rem; backdrop-filter: blur(4px);">
                    ⭐ ${course.rating}
                </div>
            </div>
            <div class="course-card-content">
                <div class="course-category">${course.category}</div>
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                
                <div class="course-meta">
                    <span>${clockIcon} ${course.duration}</span>
                    <span>${barChartIcon} ${course.level}</span>
                </div>
            </div>
        `;

        card.addEventListener('click', () => openModal(course));
        coursesGrid.appendChild(card);
    });
}

function openModal(course) {
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2 style="font-size: 1.8rem; margin-bottom: 0.5rem; line-height: 1.2;">${course.title}</h2>
            <div style="color: var(--primary); font-weight: 600; text-transform: uppercase; font-size: 0.85rem; letter-spacing: 1px;">
                ${course.category}
            </div>
        </div>
        
        <div style="height: 200px; border-radius: 12px; margin-bottom: 1.5rem; background: ${course.gradient}; position: relative; overflow: hidden;">
            ${course.image ? `<img src="${course.image}" style="width:100%; height:100%; object-fit:cover; mix-blend-mode: overlay;">` : ''}
        </div>
        
        <div style="margin-bottom: 1.5rem;">
            <p style="color: var(--text-muted); line-height: 1.6;">${course.description}</p>
        </div>
        
        <div class="modal-tags">
            <span>🕘 ${course.duration}</span>
            <span>📊 ${course.level}</span>
            <span>⭐ ${course.rating} Rating</span>
            <span>👨‍🎓 ${course.students.toLocaleString()} Students</span>
        </div>
        
        <div class="modal-actions">
            <button class="enroll-btn">Enroll Now</button>
            <button style="background: none; border: 1px solid var(--border-color); color: var(--text-main); padding: 12px; border-radius: 12px; cursor: pointer; transition: background 0.2s;" onmouseover="this.style.background='rgba(255,255,255,0.05)'" onmouseout="this.style.background='none'">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width: 20px; height: 20px;"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
            </button>
        </div>
    `;
    modal.classList.add('active');
}

closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

categoryFilters.forEach(btn => {
    btn.addEventListener('click', (e) => {
        categoryFilters.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.dataset.filter;
        renderCourses();
    });
});

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const li = link.parentElement;
        document.querySelectorAll('.nav-links li').forEach(el => el.classList.remove('active'));
        li.classList.add('active');
        
        const category = link.dataset.category;
        
        // Map "all" from dashboard nav to the filter buttons
        const targetFilterBtn = document.querySelector(`.filter-btn[data-filter="${category}"]`);
        if (targetFilterBtn) {
            categoryFilters.forEach(b => b.classList.remove('active'));
            targetFilterBtn.classList.add('active');
            currentFilter = category;
            renderCourses();
        }
    });
});

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCourses();
});

// Initial render
renderCourses();
