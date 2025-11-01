// JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Highlight current page in navigation
    highlightCurrentPage();
    
    // Update footer year
    updateFooterYear();
    
    // Initialize job panel functionality if on jobs page
    if (window.location.pathname.includes('jobs.html') || window.location.pathname.endsWith('jobs.html')) {
        initializeJobList();
        initializeJobPanel();
        initializeSearchAndFilter();
    }
});

function highlightCurrentPage() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

function updateFooterYear() {
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('footer p:last-child');
    if (yearElement) {
        yearElement.textContent = yearElement.textContent.replace('2025', currentYear);
    }
}

function initializeJobList() {
    const jobList = document.getElementById('job-list');
    const departmentsDropdown = document.getElementById('departments-dropdown');
    
    const jobs = [
        {
            id: 1,
            title: "High School Mathematics Teacher",
            department: "High School",
            type: "Full-time",
            posted: "October 10, 2023",
            description: "We are seeking an experienced Mathematics teacher for grades 9-12. The ideal candidate will have at least 3 years of teaching experience and a passion for inspiring students in STEM fields."
        },
        {
            id: 2,
            title: "Elementary School Teacher",
            department: "Elementary",
            type: "Full-time",
            posted: "October 8, 2023",
            description: "Join our elementary team as a homeroom teacher for Grade 4. We're looking for educators with strong classroom management skills and a creative approach to teaching."
        },
        {
            id: 3,
            title: "School Counselor",
            department: "Guidance",
            type: "Full-time",
            posted: "October 5, 2023",
            description: "We're seeking a licensed school counselor to support students in grades 7-12. Responsibilities include academic advising, college counseling, and providing social-emotional support."
        },
        {
            id: 4,
            title: "Science Laboratory Technician",
            department: "Science",
            type: "Part-time",
            posted: "October 3, 2023",
            description: "Support our science faculty by maintaining laboratory equipment, preparing experiments, and ensuring safety protocols are followed. Science background required."
        },
        {
            id: 5,
            title: "IT Support Specialist",
            department: "IT",
            type: "Full-time",
            posted: "October 1, 2023",
            description: "Provide technical support to staff and students, maintain computer systems, and assist with technology integration in the classroom. Networking experience preferred."
        },
        {
            id: 6,
            title: "Administrative Assistant",
            department: "Administration",
            type: "Full-time",
            posted: "September 28, 2023",
            description: "Provide administrative support to school leadership, manage correspondence, schedule appointments, and assist with school events. Strong organizational skills required."
        },
        {
            id: 7,
            title: "Physical Education Teacher",
            department: "PE",
            type: "Full-time",
            posted: "September 25, 2023",
            description: "Develop and implement physical education curriculum for middle and high school students. Coaching experience in basketball or volleyball is a plus."
        },
        {
            id: 8,
            title: "Librarian",
            department: "Library",
            type: "Full-time",
            posted: "September 22, 2023",
            description: "Manage school library resources, assist students with research, promote literacy, and organize reading programs. Library science degree preferred."
        },
        {
            id: 9,
            title: "Art Teacher",
            department: "Arts",
            type: "Part-time",
            posted: "September 20, 2023",
            description: "Teach visual arts to elementary and middle school students. Develop creative projects and organize art exhibitions. Portfolio review required."
        },
        {
            id: 10,
            title: "School Nurse",
            department: "Health",
            type: "Full-time",
            posted: "September 18, 2023",
            description: "Provide healthcare services to students, maintain health records, administer medications, and promote wellness programs. RN license required."
        }
    ];

    // Get unique departments from jobs
    const uniqueDepartments = [...new Set(jobs.map(job => job.department))];
    
    // Remove departments that don't have jobs
    const departmentItems = departmentsDropdown.querySelectorAll('.department-item');
    departmentItems.forEach(item => {
        const department = item.getAttribute('data-department');
        if (department !== 'all' && !uniqueDepartments.includes(department)) {
            item.remove();
        }
    });

    // Render all jobs initially
    jobList.innerHTML = jobs.map(job => `
        <div class="job-item" data-job="${job.id}" data-department="${job.department}">
            <h3>${job.title}</h3>
            <div class="job-meta">
                <span><i class="fas fa-map-marker-alt"></i> ${job.department} Department</span>
                <span><i class="fas fa-clock"></i> ${job.type}</span>
                <span><i class="fas fa-calendar"></i> Posted: ${job.posted}</span>
            </div>
            <p>${job.description}</p>
        </div>
    `).join('');
}

function initializeSearchAndFilter() {
    const jobSearch = document.getElementById('job-search');
    const clearSearch = document.getElementById('clear-search');
    const filterToggle = document.getElementById('filter-toggle');
    const resetFilters = document.getElementById('reset-filters');
    const departmentsDropdown = document.getElementById('departments-dropdown');
    const departmentItems = document.querySelectorAll('.department-item');
    
    let currentDepartment = 'all';
    let currentSearchTerm = '';
    
    // Search functionality with real-time filtering
    function performSearch() {
        currentSearchTerm = jobSearch.value.toLowerCase().trim();
        updateClearButton();
        filterJobs();
    }
    
    // Update clear button visibility
    function updateClearButton() {
        if (currentSearchTerm.length > 0) {
            clearSearch.classList.add('visible');
        } else {
            clearSearch.classList.remove('visible');
        }
    }
    
    // Clear search
    function clearSearchInput() {
        jobSearch.value = '';
        currentSearchTerm = '';
        updateClearButton();
        filterJobs();
        jobSearch.focus();
    }
    
    // Reset all filters
    function resetAllFilters() {
        jobSearch.value = '';
        currentSearchTerm = '';
        currentDepartment = 'all';
        updateClearButton();
        
        // Reset department selection
        departmentItems.forEach(item => {
            if (item.getAttribute('data-department') === 'all') {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        
        filterJobs();
    }
    
    // Toggle departments dropdown
    function toggleDepartmentsDropdown() {
        departmentsDropdown.classList.toggle('expanded');
        filterToggle.classList.toggle('active');
    }
    
    // Close departments dropdown when clicking outside
    function closeDepartmentsDropdown(event) {
        if (!event.target.closest('.compact-search-section')) {
            departmentsDropdown.classList.remove('expanded');
            filterToggle.classList.remove('active');
        }
    }
    
    // Department filter functionality
    function filterByDepartment(department) {
        currentDepartment = department;
        
        // Update active state
        departmentItems.forEach(item => {
            if (item.getAttribute('data-department') === department) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        
        filterJobs();
        
        // Close dropdown after selection
        departmentsDropdown.classList.remove('expanded');
        filterToggle.classList.remove('active');
    }
    
    // Combined filter function
    function filterJobs() {
        const jobItems = document.querySelectorAll('.job-item');
        let visibleCount = 0;
        
        jobItems.forEach(item => {
            const jobTitle = item.querySelector('h3').textContent.toLowerCase();
            const jobDescription = item.querySelector('p').textContent.toLowerCase();
            const jobDepartment = item.getAttribute('data-department');
            const jobMeta = Array.from(item.querySelectorAll('.job-meta span')).map(span => span.textContent.toLowerCase()).join(' ');
            
            const matchesSearch = currentSearchTerm === '' || 
                jobTitle.includes(currentSearchTerm) || 
                jobDescription.includes(currentSearchTerm) ||
                jobMeta.includes(currentSearchTerm);
            
            const matchesDepartment = currentDepartment === 'all' || jobDepartment === currentDepartment;
            
            if (matchesSearch && matchesDepartment) {
                item.classList.remove('hidden');
                visibleCount++;
            } else {
                item.classList.add('hidden');
            }
        });
        
        // Update results count
        updateResultsCount(visibleCount);
        
        // Update department counts
        updateDepartmentCounts();
        
        // Show message if no jobs found
        showNoResultsMessage(visibleCount === 0);
    }
    
    // Update results count display
    function updateResultsCount(count) {
        const resultsCount = document.getElementById('results-count');
        const resultsInfo = document.querySelector('.results-info');
        
        if (resultsCount) {
            resultsCount.textContent = count;
        }
        
        if (resultsInfo) {
            if (count === 0) {
                resultsInfo.style.background = 'var(--warning)';
                resultsInfo.style.color = 'white';
            } else {
                resultsInfo.style.background = 'var(--secondary-light)';
                resultsInfo.style.color = 'var(--text-dark)';
            }
        }
    }
    
    // Update department job counts
    function updateDepartmentCounts() {
        departmentItems.forEach(deptItem => {
            const department = deptItem.getAttribute('data-department');
            const jobItems = document.querySelectorAll('.job-item');
            let count = 0;
            
            jobItems.forEach(item => {
                const jobDepartment = item.getAttribute('data-department');
                const jobTitle = item.querySelector('h3').textContent.toLowerCase();
                const jobDescription = item.querySelector('p').textContent.toLowerCase();
                const jobMeta = Array.from(item.querySelectorAll('.job-meta span')).map(span => span.textContent.toLowerCase()).join(' ');
                
                const matchesSearch = currentSearchTerm === '' || 
                    jobTitle.includes(currentSearchTerm) || 
                    jobDescription.includes(currentSearchTerm) ||
                    jobMeta.includes(currentSearchTerm);
                
                const matchesDepartment = department === 'all' || jobDepartment === department;
                
                if (matchesSearch && matchesDepartment && !item.classList.contains('hidden')) {
                    count++;
                }
            });
            
            const countElement = deptItem.querySelector('.job-count');
            if (countElement) {
                countElement.textContent = count;
            }
        });
    }
    
    // Show/hide no results message
    function showNoResultsMessage(show) {
        const jobList = document.getElementById('job-list');
        const existingMessage = jobList.querySelector('.no-results');
        
        if (show && !existingMessage) {
            const noResults = document.createElement('div');
            noResults.className = 'no-results';
            noResults.innerHTML = `
                <i class="fas fa-search"></i>
                <h3>No jobs match your search</h3>
                <p>Try adjusting your search terms or select a different department.</p>
            `;
            jobList.appendChild(noResults);
        } else if (!show && existingMessage) {
            existingMessage.remove();
        }
    }
    
    // Event listeners
    jobSearch.addEventListener('input', performSearch);
    clearSearch.addEventListener('click', clearSearchInput);
    resetFilters.addEventListener('click', resetAllFilters);
    filterToggle.addEventListener('click', toggleDepartmentsDropdown);
    document.addEventListener('click', closeDepartmentsDropdown);
    
    departmentItems.forEach(item => {
        item.addEventListener('click', function() {
            const department = this.getAttribute('data-department');
            filterByDepartment(department);
        });
    });
    
    // Initialize with all jobs visible
    filterJobs();
}

function initializeJobPanel() {
    const jobItems = document.querySelectorAll('.job-item');
    const closePanel = document.getElementById('close-panel');
    const jobDetailsPanel = document.getElementById('job-details-panel');
    const panelOverlay = document.getElementById('panel-overlay');
    const panelContent = document.getElementById('panel-content');
    
    // Job data with simplified content (3 responsibilities and 3 requirements)
    const jobData = {
        1: {
            title: "High School Mathematics Teacher",
            department: "High School Department",
            type: "Full-time",
            posted: "October 10, 2023",
            location: "High School Building, Room 205",
            description: "We are seeking an experienced Mathematics teacher for grades 9-12. The ideal candidate will have at least 3 years of teaching experience and a passion for inspiring students in STEM fields.",
            responsibilities: [
                "Develop and implement engaging mathematics curriculum",
                "Assess student progress and provide feedback",
                "Participate in departmental meetings"
            ],
            requirements: [
                "Bachelor's degree in Mathematics or related field",
                "Valid teaching certification for secondary mathematics",
                "Minimum 3 years of teaching experience"
            ]
        },
        2: {
            title: "Elementary School Teacher",
            department: "Elementary Department",
            type: "Full-time",
            posted: "October 8, 2023",
            location: "Elementary Building, Grade 4 Wing",
            description: "Join our elementary team as a homeroom teacher for Grade 4. We're looking for educators with strong classroom management skills and a creative approach to teaching.",
            responsibilities: [
                "Create positive classroom environment",
                "Develop differentiated instruction",
                "Communicate with parents regularly"
            ],
            requirements: [
                "Bachelor's degree in Elementary Education",
                "Valid elementary teaching certification",
                "Strong classroom management skills"
            ]
        },
        3: {
            title: "School Counselor",
            department: "Guidance Office",
            type: "Full-time",
            posted: "October 5, 2023",
            location: "Student Services Building",
            description: "We're seeking a licensed school counselor to support students in grades 7-12. Responsibilities include academic advising, college counseling, and providing social-emotional support.",
            responsibilities: [
                "Provide individual counseling sessions",
                "Assist with academic planning",
                "Support college readiness initiatives"
            ],
            requirements: [
                "Master's degree in School Counseling",
                "Valid school counselor certification",
                "Experience with college admissions"
            ]
        },
        4: {
            title: "Science Laboratory Technician",
            department: "Science Department",
            type: "Part-time",
            posted: "October 3, 2023",
            location: "Science Building, Laboratories",
            description: "Support our science faculty by maintaining laboratory equipment, preparing experiments, and ensuring safety protocols are followed. Science background required.",
            responsibilities: [
                "Prepare laboratory materials",
                "Maintain laboratory equipment",
                "Ensure safety compliance"
            ],
            requirements: [
                "Associate's degree in Science or related field",
                "Experience in laboratory settings",
                "Knowledge of safety protocols"
            ]
        },
        5: {
            title: "IT Support Specialist",
            department: "IT Department",
            type: "Full-time",
            posted: "October 1, 2023",
            location: "Technology Center",
            description: "Provide technical support to staff and students, maintain computer systems, and assist with technology integration in the classroom. Networking experience preferred.",
            responsibilities: [
                "Provide technical support",
                "Maintain network infrastructure",
                "Train staff on technology"
            ],
            requirements: [
                "Bachelor's degree in Information Technology",
                "Network administration experience",
                "Strong problem-solving skills"
            ]
        },
        6: {
            title: "Administrative Assistant",
            department: "Main Office",
            type: "Full-time",
            posted: "September 28, 2023",
            location: "Main Administration Building",
            description: "Provide administrative support to school leadership, manage correspondence, schedule appointments, and assist with school events. Strong organizational skills required.",
            responsibilities: [
                "Manage executive calendars",
                "Prepare correspondence",
                "Coordinate meetings"
            ],
            requirements: [
                "Associate's degree or equivalent",
                "Proficiency in office software",
                "Strong organizational skills"
            ]
        },
        7: {
            title: "Physical Education Teacher",
            department: "PE Department",
            type: "Full-time",
            posted: "September 25, 2023",
            location: "Gymnasium and Athletic Fields",
            description: "Develop and implement physical education curriculum for middle and high school students. Coaching experience in basketball or volleyball is a plus.",
            responsibilities: [
                "Develop PE curriculum",
                "Teach sports techniques",
                "Organize sports programs"
            ],
            requirements: [
                "Bachelor's degree in Physical Education",
                "Teaching certification",
                "First Aid and CPR certification"
            ]
        },
        8: {
            title: "Librarian",
            department: "Library",
            type: "Full-time",
            posted: "September 22, 2023",
            location: "School Library Media Center",
            description: "Manage school library resources, assist students with research, promote literacy, and organize reading programs. Library science degree preferred.",
            responsibilities: [
                "Manage library collection",
                "Provide research assistance",
                "Coordinate reading programs"
            ],
            requirements: [
                "Master's degree in Library Science",
                "Library media certification",
                "Technology integration skills"
            ]
        },
        9: {
            title: "Art Teacher",
            department: "Arts Department",
            type: "Part-time",
            posted: "September 20, 2023",
            location: "Art Studio, Creative Arts Building",
            description: "Teach visual arts to elementary and middle school students. Develop creative projects and organize art exhibitions. Portfolio review required.",
            responsibilities: [
                "Develop art curriculum",
                "Teach art techniques",
                "Organize art exhibitions"
            ],
            requirements: [
                "Bachelor's degree in Fine Arts",
                "Teaching certification",
                "Portfolio of artistic work"
            ]
        },
        10: {
            title: "School Nurse",
            department: "Health Office",
            type: "Full-time",
            posted: "September 18, 2023",
            location: "Health Services Office",
            description: "Provide healthcare services to students, maintain health records, administer medications, and promote wellness programs. RN license required.",
            responsibilities: [
                "Provide healthcare services",
                "Maintain health records",
                "Administer medications"
            ],
            requirements: [
                "Registered Nurse (RN) license",
                "School nurse certification",
                "Pediatric nursing experience"
            ]
        }
    };
    
    function openJobPanel(jobId) {
        const job = jobData[jobId];
        
        if (job) {
            panelContent.innerHTML = `
                <h3>${job.title}</h3>
                <div class="job-details-meta">
                    <span><i class="fas fa-map-marker-alt"></i> ${job.department}</span>
                    <span><i class="fas fa-clock"></i> ${job.type}</span>
                    <span><i class="fas fa-calendar"></i> Posted: ${job.posted}</span>
                    ${job.location ? `<span><i class="fas fa-building"></i> ${job.location}</span>` : ''}
                </div>
                <div class="job-description">
                    <p>${job.description}</p>
                </div>
                <div class="job-responsibilities">
                    <h4>Key Responsibilities:</h4>
                    <ul>
                        ${job.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
                    </ul>
                </div>
                <div class="job-requirements">
                    <h4>Qualifications & Requirements:</h4>
                    <ul>
                        ${job.requirements.map(req => `<li>${req}</li>`).join('')}
                    </ul>
                </div>
                <div class="apply-section">
                    <button class="apply-btn">
                        <i class="fas fa-paper-plane"></i>
                        Apply for This Position
                    </button>
                    <p>Applications will be reviewed on a rolling basis until position is filled.</p>
                </div>
            `;
            
            // Apply button - SHOWS POINTER but does nothing when clicked
            const applyBtn = panelContent.querySelector('.apply-btn');
            applyBtn.addEventListener('click', function(e) {
                e.preventDefault();
                // No functionality - button does nothing when clicked
            });
            
            jobDetailsPanel.classList.add('active');
            panelOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeJobPanel() {
        jobDetailsPanel.classList.remove('active');
        panelOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    // Add click event listeners to job items
    jobItems.forEach(item => {
        item.addEventListener('click', function() {
            const jobId = this.getAttribute('data-job');
            openJobPanel(jobId);
        });
    });
    
    // Close panel events
    closePanel.addEventListener('click', closeJobPanel);
    panelOverlay.addEventListener('click', closeJobPanel);
    
    // Close panel with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeJobPanel();
        }
    });
}