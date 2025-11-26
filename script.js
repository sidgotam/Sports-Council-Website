// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Navigation toggle
    const mobileMenuButton = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Initialize modals
    initModals();
    
    // Initialize leadership section
    initLeadershipSection();
    
    // Initialize team section
    initTeamSection();
    
    // Initialize gallery section
    initGallerySection();
    
    // Initialize notification filters
    initNotificationFilters();
    
    // Initialize login/register forms
    initAuthForms();
});

// Modal functionality
function initModals() {
    const openModalButtons = document.querySelectorAll('[data-modal-target]');
    const closeModalButtons = document.querySelectorAll('[data-close-modal]');
    const modals = document.querySelectorAll('.modal');
    
    // Open modal functionality
    openModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modalId = button.getAttribute('data-modal-target');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Close modal functionality
    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal');
            if (modal) {
                modal.classList.add('hidden');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Close modal when clicking outside
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
                document.body.style.overflow = '';
            }
        });
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                if (!modal.classList.contains('hidden')) {
                    modal.classList.add('hidden');
                    document.body.style.overflow = '';
                }
            });
        }
    });
}

// Leadership section functionality
function initLeadershipSection() {
    const leaderCards = document.querySelectorAll('.leader-card');
    const leaderModal = document.getElementById('leader-modal');
    
    if (!leaderCards || !leaderModal) return;
    
    const leaderModalTitle = leaderModal.querySelector('.modal-title');
    const leaderModalImage = leaderModal.querySelector('.leader-modal-image');
    const leaderModalQuote = leaderModal.querySelector('.leader-modal-quote');
    
    leaderCards.forEach(card => {
        card.addEventListener('click', () => {
            const name = card.getAttribute('data-name');
            const role = card.getAttribute('data-role');
            const imageSrc = card.getAttribute('data-image');
            const quote = card.getAttribute('data-quote');
            
            leaderModalTitle.textContent = `${name} - ${role}`;
            leaderModalImage.src = imageSrc;
            leaderModalQuote.textContent = quote;
            
            leaderModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    });
}

// Team section functionality
function initTeamSection() {
    const memberCards = document.querySelectorAll('.member-card');
    const memberModal = document.getElementById('member-modal');
    
    if (!memberCards || !memberModal) return;
    
    const memberModalTitle = memberModal.querySelector('.modal-title');
    const memberModalImage = memberModal.querySelector('.member-modal-image');
    const memberModalRole = memberModal.querySelector('.member-modal-role');
    const memberModalBio = memberModal.querySelector('.member-modal-bio');
    const memberModalContact = memberModal.querySelector('.member-modal-contact');
    
    memberCards.forEach(card => {
        card.addEventListener('click', () => {
            const name = card.getAttribute('data-name');
            const role = card.getAttribute('data-role');
            const imageSrc = card.getAttribute('data-image');
            const bio = card.getAttribute('data-bio');
            const email = card.getAttribute('data-email');
            const phone = card.getAttribute('data-phone');
            const linkedin = card.getAttribute('data-linkedin');
            
            memberModalTitle.textContent = name;
            memberModalImage.src = imageSrc;
            memberModalRole.textContent = role;
            memberModalBio.textContent = bio;
            
            // Clear and rebuild contact information
            memberModalContact.innerHTML = '';
            
            if (email) {
                const emailItem = document.createElement('a');
                emailItem.href = `mailto:${email}`;
                emailItem.className = 'member-contact-item';
                emailItem.innerHTML = `
                    <span class="member-contact-icon">✉️</span>
                    <span>${email}</span>
                `;
                memberModalContact.appendChild(emailItem);
            }
            
            if (phone) {
                const phoneItem = document.createElement('a');
                phoneItem.href = `tel:${phone}`;
                phoneItem.className = 'member-contact-item';
                phoneItem.innerHTML = `
                    <span class="member-contact-icon">📱</span>
                    <span>${phone}</span>
                `;
                memberModalContact.appendChild(phoneItem);
            }
            
            if (linkedin) {
                const linkedinItem = document.createElement('a');
                linkedinItem.href = linkedin;
                linkedinItem.target = '_blank';
                linkedinItem.className = 'member-contact-item';
                linkedinItem.innerHTML = `
                    <span class="member-contact-icon">🔗</span>
                    <span>LinkedIn</span>
                `;
                memberModalContact.appendChild(linkedinItem);
            }
            
            memberModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    });
}


// Gallery section functionality
function initGallerySection() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const galleryModal = document.getElementById('gallery-modal');
    
    if (!galleryItems || !galleryModal) return;
    
    const galleryModalImage = galleryModal.querySelector('.gallery-modal-image');
    const galleryModalTitle = galleryModal.querySelector('.modal-title');
    const prevButton = galleryModal.querySelector('.prev-button');
    const nextButton = galleryModal.querySelector('.next-button');
    const imageCounter = galleryModal.querySelector('.image-counter');
    
    let currentIndex = 0;
    const galleryItemsArray = Array.from(galleryItems);
    
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            currentIndex = index;
            const imageSrc = item.getAttribute('data-image');
            const title = item.getAttribute('data-title');
            
            galleryModalImage.src = imageSrc;
            galleryModalTitle.textContent = title;
            updateImageCounter();
            
            galleryModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Previous button functionality
    prevButton.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + galleryItemsArray.length) % galleryItemsArray.length;
        updateGalleryModal();
    });
    
    // Next button functionality
    nextButton.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % galleryItemsArray.length;
        updateGalleryModal();
    });
    
    // Update gallery modal with current image
    function updateGalleryModal() {
        const currentItem = galleryItemsArray[currentIndex];
        const imageSrc = currentItem.getAttribute('data-image');
        const title = currentItem.getAttribute('data-title');
        
        galleryModalImage.src = imageSrc;
        galleryModalTitle.textContent = title;
        updateImageCounter();
    }
    
    // Update image counter
    function updateImageCounter() {
        imageCounter.textContent = `${currentIndex + 1} / ${galleryItemsArray.length}`;
    }
}

// Login and upload functionality
function initAuthForms() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const uploadForm = document.getElementById('upload-form');
    const uploadButton = document.querySelector('.upload-button');
    const loginModal = document.getElementById('login-modal');
    const uploadModal = document.getElementById('upload-modal');
    
    // Login form handling
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = loginForm.querySelector('[name="username"]').value;
            const password = loginForm.querySelector('[name="password"]').value;
            
            // Simulate authentication (in a real app, this would be a server request)
            if (username === 'admin' && password === 'password') {
                // Successful login
                const loginError = loginForm.querySelector('.login-error');
                if (loginError) loginError.textContent = '';
                
                // Store user session (in a real app, this might use JWT or other auth mechanisms)
                localStorage.setItem('loggedIn', 'true');
                localStorage.setItem('username', username);
                
                // Close modal
                loginModal.classList.add('hidden');
                document.body.style.overflow = '';
                
                // Update UI to reflect logged-in state
                updateAuthUI();
            } else {
                // Failed login
                const loginError = loginForm.querySelector('.login-error');
                if (loginError) loginError.textContent = 'Invalid username or password';
            }
        });
    }
    
    // Register form handling
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = registerForm.querySelector('[name="username"]').value;
            const email = registerForm.querySelector('[name="email"]').value;
            const password = registerForm.querySelector('[name="password"]').value;
            
            // Simulate registration (in a real app, this would be a server request)
            // Store user session
            localStorage.setItem('loggedIn', 'true');
            localStorage.setItem('username', username);
            
            // Close modal
            loginModal.classList.add('hidden');
            document.body.style.overflow = '';
            
            // Update UI to reflect logged-in state
            updateAuthUI();
        });
    }
    
    // Upload button handling
    if (uploadButton) {
        uploadButton.addEventListener('click', () => {
            // Check if user is logged in
            if (localStorage.getItem('loggedIn') === 'true') {
                // Show upload modal
                uploadModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            } else {
                // Show login modal
                loginModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            }
        });
    }
    
    // Upload form handling
    if (uploadForm) {
        const fileInput = uploadForm.querySelector('[name="photo"]');
        const previewImage = uploadForm.querySelector('.preview-image');
        
        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    previewImage.src = e.target.result;
                    previewImage.classList.remove('hidden');
                };
                reader.readAsDataURL(file);
            }
        });
        
        uploadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = uploadForm.querySelector('[name="title"]').value;
            const description = uploadForm.querySelector('[name="description"]').value;
            
            // Simulate upload (in a real app, this would send the file to a server)
            alert(`Image "${title}" uploaded successfully!`);
            
            // Close modal
            uploadModal.classList.add('hidden');
            document.body.style.overflow = '';
            
            // Reset form
            uploadForm.reset();
            previewImage.src = '';
            previewImage.classList.add('hidden');
        });
    }
    
    // Update auth UI based on login state
    updateAuthUI();
    
    // Handle auth tabs if they exist
    const authTabs = document.querySelectorAll('.tab-button');
    const authForms = document.querySelectorAll('.auth-form');
    
    if (authTabs.length > 0) {
        authTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.getAttribute('data-target');
                
                // Update active tab
                authTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                
                // Show target form, hide others
                authForms.forEach(form => {
                    form.classList.add('hidden');
                });
                document.getElementById(target).classList.remove('hidden');
            });
        });
    }
}

// Update UI based on authentication state
function updateAuthUI() {
    const isLoggedIn = localStorage.getItem('loggedIn') === 'true';
    const username = localStorage.getItem('username');
    
    const logoutButtons = document.querySelectorAll('.logout-button');
    const loginButtons = document.querySelectorAll('.login-button');
    const userDisplays = document.querySelectorAll('.user-display');
    const uploadButtons = document.querySelectorAll('.upload-button');
    
    if (isLoggedIn) {
        // Update user displays
        userDisplays.forEach(display => {
            display.textContent = username;
            display.classList.remove('hidden');
        });
        
        // Show logout buttons, hide login buttons
        logoutButtons.forEach(button => button.classList.remove('hidden'));
        loginButtons.forEach(button => button.classList.add('hidden'));
        
        // Enable upload buttons
        uploadButtons.forEach(button => {
            button.disabled = false;
            button.setAttribute('data-modal-target', 'upload-modal');
        });
    } else {
        // Hide user displays
        userDisplays.forEach(display => display.classList.add('hidden'));
        
        // Hide logout buttons, show login buttons
        logoutButtons.forEach(button => button.classList.add('hidden'));
        loginButtons.forEach(button => button.classList.remove('hidden'));
        
        // Disable direct upload, show login instead
        uploadButtons.forEach(button => {
            button.disabled = false;
            button.setAttribute('data-modal-target', 'login-modal');
        });
    }
}

// Notification filters functionality
function initNotificationFilters() {
    const filterButtons = document.querySelectorAll('.filter-button');
    const notificationCards = document.querySelectorAll('.notification-card');
    
    if (!filterButtons.length || !notificationCards.length) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active filter
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filter = button.getAttribute('data-filter');
            
            // Filter notifications
            notificationCards.forEach(card => {
                if (filter === 'all') {
                    card.classList.remove('hidden');
                } else {
                    const category = card.getAttribute('data-category');
                    if (category === filter) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                }
            });
        });
    });
}

// Logout functionality
function logout() {
    // Clear user session
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('username');
    
    // Update UI
    updateAuthUI();
}

// Initialize event listeners for logout buttons
document.addEventListener('DOMContentLoaded', function() {
    const logoutButtons = document.querySelectorAll('.logout-button');
    logoutButtons.forEach(button => {
        button.addEventListener('click', logout);
    });
});
// Sample leader data
// Full Updated JS Code

// Leader and Team Data
// Full Updated JS Code with Scroll, Upload, Contact Fixes, Media Upload Functionality

// Leader and Team Data
const leaders = [
    {
      name: "Prince Rajpoot",
      role: "CSA Chairman",
      image: "images/leader1.jpg",
      quote: "Leadership is action, not position.",
      about: "As the Chairman of the Council of Student Activities (CSA), it gives me immense pleasure to witness the enthusiasm, dedication, and sportsmanship displayed by our students across various sports and fitness initiatives. The Sports Council plays a vital role in nurturing discipline, teamwork, and a healthy competitive spirit among students.\tOur aim is to provide a platform where talent meets opportunity — encouraging every student to participate, perform, and excel. From zonal-level achievements to inter-institutional victories, our athletes have consistently brought pride to our institution. I extend my heartfelt congratulations to all the teams and individuals who have represented REC Ambedkar Nagar with honor.\tLet us continue to foster a culture of sports, health, and unity. Together, we build not just players, but leaders of tomorrow.",
      email: "princeraj@recabn.ac.in"

    },
    {
      name: "Shivendu Mishra",
      role: "Sports Convener",
      image: "images/leader2.jpg",
      quote: "Winning isn't everything, but wanting to win is.",
      about: "At the heart of REC Ambedkar Nagar’s vibrant student life lies the spirit of sportsmanship, unity, and determination—and the Sports Council is proud to uphold and promote these values. We believe sports are more than just competitions; they are a way to build character, develop leadership, and create lifelong memories. Whether it’s on the field, the court, or the track, every game is an opportunity to learn, grow, and push beyond limits.\tThe Sports Council is committed to nurturing talent, organizing inclusive and impactful events, and ensuring that every student gets a platform to showcase their potential. From inter-branch tournaments to prestigious events like TVARAN, zonal meets, and national competitions, we strive to make sports an integral and celebrated part of campus life.\tWe take immense pride in our athletes’ achievements—be it the volleyball team’s gold in TVARAN, the basketball team’s triumph at IIIT Allahabad, or the consistent efforts of individuals who represent our college with passion and pride. These victories reflect our shared dedication, teamwork, and the relentless effort of every player, captain, and volunteer behind the scenes.\tAs we move ahead, the Sports Council remains committed to creating more opportunities, fostering inclusivity, and encouraging every student—regardless of skill level—to step into the world of sports. Together, let’s build a legacy where effort is respected, talent is nurtured, and the spirit of the game always comes first.",
      mail: "shivendu@recabn.ac.in"
    }
  ];
  
  const teamMembers = [
    {
       name: "Shivangi Yadav",
        role: "Senior Sports Secretary Girls",
        image: "images/member1.jpg",
        bio: "As a dedicated volleyball player, I feel proud to be part of the vibrant sports culture at REC Ambedkar Nagar. Volleyball has taught me the true meaning of teamwork, perseverance, and pushing beyond limits. Every match, every practice has shaped me into a stronger, more focused individual, and I hope to inspire more girls to step onto the court with confidence and passion. Together, let’s continue to break barriers, support one another, and make our presence felt through dedication and unity in every game we play.",
        instagram: "https://instagram.com/_shivi_4817"
    },
    {
     name: "Nikhil Yadav",
        role: "Senior Sports Secretary Boys",
        image: "images/member2.jpg",
        bio: "Being deeply involved in football, cricket, and volleyball, I’m Nikhil—someone who believes that sports are not just games but a way of life. Each sport has taught me something unique: football sharpened my agility and decision-making, cricket built my patience and focus, and volleyball fueled my energy and teamwork. These experiences have shaped who I am, both on and off the field. At REC Ambedkar Nagar, I aim to carry this spirit forward by motivating others to find their game, stay consistent, and give their best—because true growth begins the moment you step out to play.",
        instagram: "https://instagram.com/nikhil_._yaadav",
        Email:"learning4nikhil9336@gmail.com"
    },
        {
      name: "Anurag Maurya",
      role: "Sports Secretary",
      image: "images/member3.jpg",
      bio: "As part of the Sports Council, I, feel proud to contribute to building a vibrant sports environment at REC Ambedkar Nagar. During my school years, I had the privilege of leading my team as the Volleyball captain, which taught me leadership and discipline early on. Currently, I actively represent the college in volleyball, this sports that continue to fuel my passion and team spirit. I’m committed to encouraging participation, nurturing talent, and helping our teams shine with pride and purpose in every tournament we play.",
      email: "annu_maurya19@gmail.com",
      instagram: "https://instagram.com/annu_maurya19"},
      {
        name: "Shivesh Singh",
        role: "Sports Secretary",
        image: "images/member4.jpg",
        bio: "As a dedicated Cricket player, I feel proud to be part of the vibrant sports culture at REC Ambedkar Nagar. Cricket has taught me the true meaning of teamwork, perseverance, and pushing beyond limits. Every match, every practice has shaped me into a stronger, more focused individual, and I hope to inspire more boys to step onto the court with confidence and passion. Together, let’s continue to break barriers, support one another, and make our presence felt through dedication and unity in every game we play.",
        instagram: "https://instagram.com/singh_shivesh_"
    },
    {
        name: "Vivek Shukla",
        role: "Sports Secretary",
        image: "images/member5.jpg",
        bio: "Being deeply involved in football, cricket, and volleyball, I’m Nikhil—someone who believes that sports are not just games but a way of life. Each sport has taught me something unique: football sharpened my agility and decision-making, cricket built my patience and focus, and volleyball fueled my energy and teamwork. These experiences have shaped who I am, both on and off the field. At REC Ambedkar Nagar, I aim to carry this spirit forward by motivating others to find their game, stay consistent, and give their best—because true growth begins the moment you step out to play.",
        instagram: "https://instagram.com/nikhil_._yaadav",
        Email:"learning4nikhil9336@gmail.com"
    },
    {name: "Anjali Verma",
    role: "Sports Secretary",
    image: "images/member6.jpg",
    bio: "Passionate and dedicated Basketball player with a strong commitment to teamwork, discipline, and performance on and off the court. As an active member of the Sports Council at REC Ambedkar Nagar, I strive to promote sports culture, organize events, and inspire fellow students to engage in athletics. Whether representing my college in tournaments or contributing to council activities, I believe in leading by example and pushing limits every day.",
    instagram: "https://instagram.com",
    Email:"deepti.it2022-23@recabn.ac.in"
    },
    {
        name: "Saurabh Vishvkarma",
        role: "Sports Secretary",
        image: "images/member4.jpg",
        bio: "As a dedicated Football player, I feel proud to be part of the vibrant sports culture at REC Ambedkar Nagar. Cricket has taught me the true meaning of teamwork, perseverance, and pushing beyond limits. Every match, every practice has shaped me into a stronger, more focused individual, and I hope to inspire more boys to step onto the court with confidence and passion. Together, let’s continue to break barriers, support one another, and make our presence felt through dedication and unity in every game we play.",
        instagram: "https://instagram.com/singh_shivesh_"
    },


    // ➕ Continue this for all 14 members
  ];
  
  
  // Smooth Scroll to Section
  function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  }
  
  // Initialize Leadership Section
  function initLeadershipSection() {
    const container = document.getElementById("leadership-container");
    container.innerHTML = leaders.map(leader => `
      <div 
        class="leader-card"
        data-name="${leader.name}"
        data-role="${leader.role}"
        data-image="${leader.image}"
        data-quote="${leader.quote}"
        data-about="${leader.about || ''}"
        data-instagram="${leader.instagram || leader.email || leader.mail || ''}"
       onclick="showLeaderModal('${leader.name}')"
      >
        <div class="leader-image-container" >
          <img src="${leader.image}" alt="${leader.name}" class="leader-image">
          <div class="leader-image-overlay"></div>
        </div>
        <div class="leader-info">
          <h3 class="leader-name">${leader.name}</h3>
          <p class="leader-role">${leader.role}</p>
          <p class="leader-prompt">${leader.quote}</p>
        </div>
      </div>
    `).join('');
  }


 

  function setupLeaderCardListeners() {
    const leaderCards = document.querySelectorAll('.leader-card');
    const leaderModal = document.getElementById('leader-modal');
  
    const title = document.getElementById('leader-modal-title');
    const image = document.getElementById('leader-modal-image');
    const quote = document.getElementById('leader-modal-quote');
    const about = document.getElementById('leader-modal-about');
    const instagram = document.getElementById('leader-instagram');
  
    leaderCards.forEach(card => {
      card.addEventListener('click', () => {
        title.textContent = `${card.dataset.name} - ${card.dataset.role}`;
        image.src = card.dataset.image;
        quote.textContent = card.dataset.quote;
        about.textContent = card.dataset.about;
        instagram.href = card.dataset.instagram || "#";
        leaderModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      });
    });
  }
  
  
  function showLeaderModal(name) {
    const leader = leaders.find(l => l.name === name);
    if (!leader) return;
    console.log("Leader details : ", leader)

    document.getElementById('leader-modal-title').textContent = `${leader.name} - ${leader.role}`;
    document.getElementById('leader-modal-image').src = leader.image;
    document.getElementById('leader-modal-quote').textContent = leader.quote;
    document.getElementById('leader-modal-about').textContent = leader.about || '';
    document.getElementById('leader-instagram').href = leader.email || leader.mail || '#';
    document.getElementById('leader-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  
  
  // Initialize Team Section
  function initTeamSection() {
    const container = document.getElementById("team-container");
    container.innerHTML = teamMembers.map(member => `
      <div class="member-card" onclick="showMemberModal('${member.name}')">
        <div class="member-inner">
          <div class="member-image-container">
            <img src="${member.image}" alt="${member.name}" class="member-image">
            <div class="member-image-overlay"></div>
            <div class="member-name-container">
              <p class="member-short-name">${member.name}</p>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }
  
  // Show Member Modal
  function showMemberModal(name) {
    const member = teamMembers.find(m => m.name === name);
    document.getElementById('member-modal-title').textContent = member.name;
    document.getElementById('member-modal-image').src = member.image;
    document.getElementById('member-modal-role').textContent = member.role;
    document.getElementById('member-modal-bio').textContent = member.bio;
    document.getElementById('member-instagram').href = member.instagram;
    document.getElementById('member-email').href = `mailto:${member.email}`;
    document.getElementById('member-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  
  // Image Upload Preview and Local Gallery Rendering
  function handleImagePreview() {
    const input = document.getElementById('photo-file');
    const preview = document.getElementById('preview-image');
    const gallery = document.getElementById('gallery-section');
  
    if (input && preview) {
      input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = () => {
            preview.src = reader.result;
            preview.classList.remove('hidden');
  
            // Also display image in gallery
            const img = document.createElement('img');
            img.src = reader.result;
            img.alt = 'Uploaded Image';
            img.classList.add('uploaded-gallery-image');
            if (gallery) gallery.appendChild(img);
          };
          reader.readAsDataURL(file);
        }
      });
    }
  }
  
  // Contact Us Styling Enhancement
  function styleContactSection() {
    const contact = document.querySelector('.contact-section');
    if (contact) {
      contact.style.padding = '4rem 1rem';
      contact.style.backgroundColor = '#f3f4f6';
      contact.style.textAlign = 'center';
    }
    const methods = document.querySelectorAll('.contact-method');
    methods.forEach(method => {
      method.style.display = 'flex';
      method.style.flexDirection = 'row'; // Ensures horizontal layout
      method.style.alignItems = 'center';
      method.style.justifyContent = 'flex-start';
      method.style.gap = '1rem';
      method.style.background = '#fff';
      method.style.padding = '1.5rem';
      method.style.borderRadius = '1rem';
      method.style.boxShadow = '0 2px 6px rgba(0,0,0,0.1)';
      method.style.width = '100%';
      method.style.maxWidth = '400px';
      method.style.margin = '0 auto';
      method.style.transition = 'transform 0.2s';
    });
  }
  const wrapper = document.querySelector('.contact-methods');
  if (wrapper) {
    wrapper.style.display = 'flex';
    wrapper.style.flexWrap = 'wrap';
    wrapper.style.justifyContent = 'center';
    wrapper.style.gap = '2rem';
  }
    
  // Close Modals
  function closeLeaderMessage() {
    document.getElementById('leader-modal').classList.add('hidden');
    document.body.style.overflow = '';
  }
  
  function closeMemberDetails() {
    document.getElementById('member-modal').classList.add('hidden');
    document.body.style.overflow = '';
  }
  
  // Initialize on DOM load
  window.addEventListener('DOMContentLoaded', () => {
    initLeadershipSection();
    initTeamSection();
    handleImagePreview();
    styleContactSection();
  });
  document.getElementById('leader-instagram').href = leader.instagram;
document.getElementById('leader-email').href = `mailto:${leader.email}`;
document.getElementById('leader-email').style.display = 'inline-flex';
document.getElementById('leader-email').style.alignItems = 'center';
document.getElementById('leader-email').style.gap = '0.5rem';
window.addEventListener('DOMContentLoaded', () => {
    initLeadershipSection();
    setupLeaderCardListeners();  // ✅ Add this right after
    initTeamSection();
    handleImagePreview();
    styleContactSection();
  });
  const images = document.querySelectorAll('.gallery-img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');

images.forEach((img) => {
  img.addEventListener('click', () => {
    lightbox.style.display = 'block';
    lightboxImg.src = img.src;
  });
});

closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = 'none';
  }
});

  
  

