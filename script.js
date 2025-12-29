// --- Data Source ---
const blogPosts = [
    {
        id: 1,
        title: "The Future of Artificial Intelligence: Trends and Predictions",
        excerpt: "Exploring the latest developments in AI technology and what they mean for our future. From machine learning to neural networks, discover the innovations shaping tomorrow.",
        category: "technology",
        author: "Sarah Johnson",
        date: "2024-12-15",
        readTime: "8 min read",
        icon: "🤖",
        featured: true,
        fullContent: `<h3>Introduction to Modern AI</h3><p>Artificial Intelligence has evolved dramatically over the past decade, transforming from a futuristic concept into an integral part of our daily lives. In this comprehensive article, we'll explore the cutting-edge developments that are shaping the future of AI.</p><h3>Key Trends in AI Development</h3><p>The landscape of artificial intelligence is constantly evolving. Machine learning algorithms are becoming more sophisticated, enabling computers to learn from data with minimal human intervention. Deep learning networks are achieving unprecedented accuracy in image recognition, natural language processing, and predictive analytics.</p><h3>Impact on Industries</h3><p>From healthcare to finance, AI is revolutionizing how businesses operate. Medical diagnosis systems powered by AI can detect diseases earlier than ever before. Financial institutions use AI algorithms to detect fraud and make investment decisions.</p>`
    },
    {
        id: 2,
        title: "10 Essential Productivity Tips for Remote Workers",
        excerpt: "Master the art of working from home with these proven strategies. Learn how to maintain focus, set boundaries, and achieve work-life balance in a remote environment.",
        category: "lifestyle",
        author: "Michael Chen",
        date: "2024-12-12",
        readTime: "6 min read",
        icon: "💼",
        featured: false,
        fullContent: `<h3>The Remote Work Revolution</h3><p>Remote work has become the new normal for millions of professionals worldwide. While it offers flexibility and freedom, it also presents unique challenges that require thoughtful solutions.</p><h3>Create a Dedicated Workspace</h3><p>Having a designated area for work helps your brain switch into professional mode. This doesn't require a full home office—even a specific corner of a room can work wonders for your productivity and mental clarity.</p><h3>Establish a Routine</h3><p>Start your day at the same time, get dressed as if you're going to an office, and maintain regular working hours. Routines provide structure and help separate your work life from your personal life.</p>`
    },
    {
        id: 3,
        title: "Hidden Gems: Exploring Off-the-Beaten-Path Destinations in Europe",
        excerpt: "Discover enchanting European towns and villages that most tourists never see. From medieval castles to coastal paradises, these destinations offer authentic experiences.",
        category: "travel",
        author: "Emma Rodriguez",
        date: "2024-12-10",
        readTime: "10 min read",
        icon: "✈️",
        featured: false,
        fullContent: `<h3>Beyond the Tourist Trail</h3><p>While Paris, Rome, and Barcelona are magnificent, Europe's true magic often lies in its lesser-known corners. These hidden gems offer authentic cultural experiences without the overwhelming crowds.</p><h3>The Charm of Small Towns</h3><p>Medieval villages perched on hillsides, coastal towns with colorful houses, and countryside retreats where time seems to stand still—these places offer a glimpse into Europe's rich heritage and slower pace of life.</p><h3>Cultural Immersion</h3><p>In these off-the-beaten-path destinations, you'll have the opportunity to interact with locals, learn about regional traditions, and taste authentic cuisine that hasn't been adapted for mass tourism.</p>`
    },
    {
        id: 4,                
        title: "The Art of Mindful Eating: Transform Your Relationship with Food",
        excerpt: "Learn how mindful eating can improve your health and enjoyment of meals. Discover techniques to savor food, recognize hunger cues, and develop a healthier relationship with eating.",
        category: "food",
        author: "Lisa Thompson",
        date: "2024-12-08",
        readTime: "7 min read",
        icon: "🍽️",
        featured: false,
        fullContent: `<h3>What is Mindful Eating?</h3><p>Mindful eating is the practice of being fully present during meals, paying attention to the taste, texture, and experience of food without judgment or distraction. It's about reconnecting with the joy of eating and listening to your body's signals.</p><h3>Benefits of Mindful Eating</h3><p>This approach can lead to better digestion, improved portion control, greater satisfaction from meals, and a healthier relationship with food. It helps break the cycle of emotional eating and encourages appreciation for the nourishment food provides.</p><h3>Practical Techniques</h3><p>Start by eliminating distractions—put away your phone and turn off the TV. Eat slowly, chewing each bite thoroughly. Notice the colors, smells, and flavors of your food.</p>`
    },
    {
        id: 5,
        title: "Building a Successful Startup: Lessons from the Trenches",
        excerpt: "Real-world insights from entrepreneurs who've built thriving businesses. Learn about common pitfalls, winning strategies, and the mindset needed to succeed in today's competitive landscape.",
        category: "business",
        author: "David Park",
        date: "2024-12-05",
        readTime: "9 min read",
        icon: "🚀",
        featured: false,
        fullContent: `<h3>The Entrepreneurial Journey</h3><p>Starting a business is an exhilarating yet challenging endeavor. Success requires more than just a great idea—it demands perseverance, adaptability, and strategic thinking. Here are lessons learned from founders who've navigated these waters.</p><h3>Validating Your Idea</h3><p>Before investing significant time and resources, validate your concept with potential customers. Build a minimum viable product (MVP), gather feedback, and be willing to pivot based on what you learn.</p><h3>Building the Right Team</h3><p>Your team can make or break your startup. Look for people who complement your skills, share your vision, and bring diverse perspectives.</p>`
    },
    {
        id: 6,
        title: "Web Development Trends 2025: What's Next for Developers",
        excerpt: "Stay ahead of the curve with the latest web development technologies and practices. From progressive web apps to AI integration, explore what's shaping the future of web development.",
        category: "technology",
        author: "Alex Kumar",
        date: "2024-12-03",
        readTime: "8 min read",
        icon: "💻",
        featured: false,
        fullContent: `<h3>The Evolving Web Landscape</h3><p>Web development continues to evolve at a rapid pace. New frameworks, tools, and methodologies emerge constantly, challenging developers to stay current while delivering exceptional user experiences.</p><h3>Progressive Web Applications</h3><p>PWAs bridge the gap between web and mobile apps, offering offline functionality, push notifications, and app-like experiences through web browsers.</p><h3>AI and Machine Learning Integration</h3><p>Artificial intelligence is no longer just for tech giants. Modern web applications increasingly incorporate AI features like chatbots, personalization engines, and predictive analytics.</p>`
    },
    {
        id: 7,
        title: "Minimalist Living: Finding Joy in Less",
        excerpt: "Discover how simplifying your life can lead to greater happiness and fulfillment. Learn practical steps to declutter your space, mind, and schedule for a more intentional lifestyle.",
        category: "lifestyle",
        author: "Rachel Green",
        date: "2024-12-01",
        readTime: "6 min read",
        icon: "🌱",
        featured: false,
        fullContent: `<h3>The Philosophy of Less</h3><p>Minimalism isn't about deprivation—it's about making room for what truly matters. By removing excess, we create space for experiences, relationships, and activities that bring genuine joy and fulfillment to our lives.</p><h3>Starting Your Journey</h3><p>Begin with one area of your life. It might be your closet, your schedule, or your digital life. The key is to evaluate each item or commitment and ask whether it adds value or merely takes up space.</p>`
    },
    {
        id: 8,
        title: "Mediterranean Cuisine: A Journey Through Flavors and Health",
        excerpt: "Explore the delicious and nutritious world of Mediterranean cooking. From olive oil to fresh seafood, learn about ingredients and recipes that promote longevity and wellbeing.",
        category: "food",
        author: "Marco Rossi",                
        date: "2024-11-28",
        readTime: "7 min read",
        icon: "🫒",
        featured: false,
        fullContent: `<h3>The Mediterranean Diet Philosophy</h3><p>Mediterranean cuisine is more than just food—it's a lifestyle that emphasizes fresh, seasonal ingredients, social dining, and balanced nutrition. This approach to eating has been linked to numerous health benefits and increased longevity.</p><h3>Key Ingredients</h3><p>Olive oil serves as the foundation, providing healthy fats and rich flavor. Fresh vegetables, legumes, whole grains, and moderate amounts of fish and poultry create a balanced, nutrient-dense diet.</p>`
    },
    {
        id: 9,
        title: "Digital Nomad Life: Working While Exploring the World",
        excerpt: "Living and working from anywhere sounds like a dream. Learn the realities, challenges, and rewards of the digital nomad lifestyle from those who've embraced location independence.",
        category: "travel",
        author: "Chris Anderson",
        date: "2024-11-25",
        readTime: "9 min read",
        icon: "🌍",
        featured: false,
        fullContent: `<h3>The Digital Nomad Revolution</h3><p>Technology has made it possible to work from virtually anywhere with an internet connection. This freedom has given rise to a global community of professionals who've chosen to blend work with travel.</p><h3>Essential Requirements</h3><p>Success as a digital nomad requires reliable income, strong self-discipline, and adaptability. You'll need to manage time zones, find consistent internet access, and maintain productivity in constantly changing environments.</p>`
    },
    {
        id: 10,
        title: "The Psychology of Money: Building Wealth Through Better Mindsets",
        excerpt: "Your relationship with money shapes your financial future. Explore psychological principles that can help you make smarter financial decisions and build lasting wealth.",
        category: "business",
        author: "Jennifer Williams",
        date: "2024-11-22",
        readTime: "8 min read",
        icon: "💰",
        featured: false,
        fullContent: `<h3>Understanding Your Money Mindset</h3><p>Our financial behaviors are deeply influenced by psychological factors—childhood experiences, cultural messages, and emotional associations with money. Recognizing these patterns is the first step toward making more conscious financial decisions.</p><h3>The Power of Delayed Gratification</h3><p>The ability to postpone immediate rewards for greater future benefits is a strong predictor of financial success.</p>`
    },
    {
        id: 11,
        title: "Sustainable Fashion: Style with a Conscience",
        excerpt: "Fashion doesn't have to cost the earth. Discover how to build a stylish wardrobe while supporting ethical practices and environmental sustainability.",
        category: "lifestyle",
        author: "Sophie Laurent",
        date: "2024-11-20",
        readTime: "7 min read",
        icon: "👗",                
        featured: false,
        fullContent: `<h3>The True Cost of Fast Fashion</h3><p>The fashion industry is one of the world's largest polluters, with fast fashion contributing significantly to environmental degradation and poor labor conditions. Understanding this impact is crucial for making more conscious choices.</p><h3>Quality Over Quantity</h3><p>Building a sustainable wardrobe starts with choosing well-made pieces that last. While these items may cost more initially, their durability and timeless style provide better value long-term.</p>`
    },
    {
        id: 12,
        title: "The Science of Sleep: Optimizing Your Rest for Better Performance",
        excerpt: "Quality sleep is fundamental to health and productivity. Learn evidence-based strategies to improve your sleep and wake up refreshed and energized every day.",
        category: "lifestyle",
        author: "Dr. James Mitchell",
        date: "2024-11-18",
        readTime: "8 min read",
        icon: "😴",
        featured: false,
        fullContent: `<h3>Why Sleep Matters</h3><p>Sleep isn't just downtime—it's when your body repairs itself, consolidates memories, and regulates hormones. Chronic sleep deprivation affects everything from immune function to emotional regulation and cognitive performance.</p><h3>Understanding Sleep Cycles</h3><p>Sleep occurs in cycles of approximately 90 minutes, moving through different stages from light sleep to deep sleep and REM. Each stage serves important functions.</p>`
    }
];

let currentCategory = 'all';
let searchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedPost();
    renderPosts();
    setupEventListeners();
    setupScrollFeatures();
});

// Debounce utility
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', { 
         year: 'numeric', 
         month: 'long', 
         day: 'numeric' 
     });
}

function setupEventListeners() {
    document.getElementById('menuToggle').addEventListener('click', () => {
        document.getElementById('navMenu').classList.toggle('active');
    });

    // 1. Live Grid Filtering
    document.getElementById('searchInput').addEventListener('input', debounce((e) => {
        searchQuery = e.target.value.toLowerCase();
        renderPosts();
    }, 300));

    // 2. UPDATED FEATURE: Reliable Search Button Logic
    document.getElementById('searchIconBtn').addEventListener('click', () => {
        const query = document.getElementById('searchInput').value.toLowerCase();
        
        // 1. Force update search state
        searchQuery = query;
        
        // 2. FORCE RESET CATEGORY to 'all'
        // This is crucial. If a user was on "Technology" and searched "Food", 
        // it would return 0 results without this line.
        currentCategory = 'all';
        
        // 3. Update Visual State of Filter Buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if(btn.dataset.category === 'all') btn.classList.add('active');
        });

        if(!query) {
            document.getElementById('searchInput').focus();
            renderPosts(); // Clear search if empty
            return;
        }

        // 4. Find matches across ALL posts (since we reset category)
        const matchedPosts = blogPosts.filter(post => 
            post.title.toLowerCase().includes(query) ||
            post.excerpt.toLowerCase().includes(query) ||
            post.author.toLowerCase().includes(query)
        );

        // 5. Logic
        if (matchedPosts.length === 1) {
            // Scenario 1: Exactly one match found -> Open modal immediately
            openPost(matchedPosts[0].id);
        } else if (matchedPosts.length > 1) {
            // Scenario 2: Multiple matches found -> Scroll to grid and show only matches
            window.location.href = '#posts'; 
            renderPosts(); // This will re-render grid using the new searchQuery and 'all' category
        } else {
            // Scenario 3: No matches found
            alert("No matching posts found.");
            renderPosts(); // Update grid (will show 'No Results' state)
        }
    });

    document.getElementById('filterBar').addEventListener('click', (e) => {
        if (!e.target.classList.contains('filter-btn')) return;
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        currentCategory = e.target.dataset.category;
        renderPosts();
    });

    document.getElementById('modalClose').addEventListener('click', closeModal);
    
    document.getElementById('postModal').addEventListener('click', (e) => {
        if (e.target.id === 'postModal') closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.getElementById('postModal').classList.contains('active')) {
            closeModal();
        }
    });

    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('emailInput').value;
        if(email) {
            alert(`Thanks for subscribing with ${email}! 🎉`);
            e.target.reset();
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            if(link.getAttribute('href').startsWith('#')) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                e.target.classList.add('active');
                 document.getElementById('navMenu').classList.remove('active');
            }
        });
    });
}

function renderFeaturedPost() {
    const featured = blogPosts.find(post => post.featured);
    if (!featured) return;

    const featuredContainer = document.getElementById('featuredPost');
    featuredContainer.className = "featured-post";
    featuredContainer.innerHTML = `
        <div class="featured-image" role="img" aria-label="${featured.title}">${featured.icon}</div>
        <div class="featured-content">
            <span class="featured-badge">Featured Entry</span>
            <h2 class="featured-title">${featured.title}</h2>
            <div class="featured-meta">
                <span>📅 ${formatDate(featured.date)}</span>
                <span>✍️ ${featured.author}</span>
                <span>⏱️ ${featured.readTime}</span>
            </div>
            <p class="featured-excerpt">${featured.excerpt}</p>
            <button class="read-more-btn" onclick="openPost(${featured.id})">Read Full Article →</button>
        </div>
    `;
}

function renderPosts() {
    const filtered = blogPosts.filter(post => {
        const matchesCategory = currentCategory === 'all' || post.category === currentCategory;
        const matchesSearch = searchQuery === '' || 
            post.title.toLowerCase().includes(searchQuery) ||
            post.excerpt.toLowerCase().includes(searchQuery) ||
            post.author.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });

    const grid = document.getElementById('postsGrid');
    const noResults = document.getElementById('noResults');

    if (filtered.length === 0) {
        grid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    grid.style.display = 'grid';
    noResults.style.display = 'none';

    grid.innerHTML = filtered.map(post => `
        <article class="post-card" onclick="openPost(${post.id})" role="button" tabindex="0" aria-label="Read more about ${post.title}">
            <div class="post-image" role="img" aria-hidden="true">${post.icon}</div>
            <div class="post-content">
                <span class="post-category">${post.category}</span>
                <h3 class="post-title">${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <div class="post-meta">
                    <div class="post-author">
                        <span>✍️</span>
                        <span>${post.author}</span>
                    </div>
                    <span>⏱️ ${post.readTime}</span>
                </div>
            </div>
        </article>
    `).join('');
     document.querySelectorAll('.post-card').forEach(card => {
         card.addEventListener('keydown', (e) => {
             if (e.key === 'Enter' || e.key === ' ') {
                 e.preventDefault();
                 card.click();
             }
         });
     });
}

function openPost(postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (!post) return;

    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div class="post-image" role="img" aria-hidden="true">${post.icon}</div>
        <span class="post-category" style="padding: 0.5rem 1rem; border-radius: 20px; font-weight: bold;">${post.category.toUpperCase()}</span>
        <h2>${post.title}</h2>
        <div class="post-meta">
            <span>📅 ${formatDate(post.date)}</span>
            <span style="margin: 0 1rem;">|</span>
            <span>✍️ ${post.author}</span>
            <span style="margin: 0 1rem;">|</span>
            <span>⏱️ ${post.readTime}</span>
        </div>
        <div class="full-content">${post.fullContent}</div>
    `;
    
    const modal = document.getElementById('postModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('postModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
         document.getElementById('modalBody').innerHTML = '';
    }, 300);
}

function setupScrollFeatures() {
    const progress = document.getElementById('readingProgress');
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.scrollY;
        const progressPercent = documentHeight > 0 ? (scrolled / documentHeight) * 100 : 0;
        progress.style.width = progressPercent + '%';

        if (scrolled > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}