import { BlogPost, Leader } from './types';

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    created_at: new Date('2023-10-22').toISOString(),
    slug: 'finding-peace-in-the-storm',
    title: 'Finding Peace in the Storm',
    author: 'Alice Johnson',
    summary: 'In a world full of chaos, how can we find true and lasting peace? This week, we explore biblical principles for maintaining tranquility amidst life\'s storms.',
    imageUrl: 'https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?auto=format&fit=crop&w=800&q=80',
    content: `
      <p class="mb-4">Life is often unpredictable. One moment, the seas are calm, and the next, we find ourselves in the midst of a raging storm. It's during these turbulent times that our faith is tested, and our need for peace becomes most profound. The Bible offers timeless wisdom on how to anchor ourselves in God's presence, even when the winds and waves of circumstance threaten to overwhelm us.</p>
      <p class="mb-4">One of the most powerful reminders comes from Philippians 4:6-7: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus." This passage doesn't promise an absence of trouble; instead, it offers a pathway to peace right in the middle of it.</p>
      <h3 class="text-2xl font-serif text-zion-maroon mt-6 mb-3">Practical Steps to Cultivate Peace:</h3>
      <ul class="list-disc list-inside space-y-2 mb-4">
        <li><strong>Prayer and Petition:</strong> Turn your worries into prayers. Voicing your concerns to God is an act of trust that releases the burden from your shoulders.</li>
        <li><strong>Thanksgiving:</strong> Cultivate a heart of gratitude. Focusing on blessings, even small ones, can shift your perspective from the size of the storm to the greatness of God.</li>
        <li><strong>Meditation on Scripture:</strong> Immerse yourself in promises of God's faithfulness and protection. Let His word be the anchor for your soul.</li>
      </ul>
      <p>Finding peace is not a one-time event but a continuous journey of turning our hearts toward God. It is a peace that doesn't depend on our external circumstances but on the unchanging character of our Creator. May you find this transcendent peace today, no matter what storm you may be facing.</p>
    `,
    tags: ['Faith', 'Peace', 'Spiritual Growth'],
  },
  {
    id: 2,
    created_at: new Date('2023-10-15').toISOString(),
    slug: 'the-art-of-graceful-giving',
    title: 'The Art of Graceful Giving',
    author: 'Mark Williams',
    summary: 'Giving is a core tenet of our faith, but what does it mean to give with a joyful and graceful heart? We delve into the motivations and blessings behind generosity.',
    imageUrl: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
    content: `
      <p class="mb-4">Generosity is more than just a transaction; it's an expression of the heart. The Apostle Paul writes in 2 Corinthians 9:7, "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver." This verse captures the essence of graceful giving: it is intentional, heartfelt, and joyful.</p>
      <p class="mb-4">When we give out of a sense of obligation or pressure, we miss the blessing that comes with it. True generosity flows from a place of gratitude for what we have received from God. It's a recognition that everything we have is a gift, and we are merely stewards of His resources. By giving back a portion of what He has entrusted to us, we participate in His work in the world and demonstrate our trust in His provision.</p>
      <h3 class="text-2xl font-serif text-zion-maroon mt-6 mb-3">How to Cultivate a Cheerful Heart in Giving:</h3>
      <ul class="list-disc list-inside space-y-2 mb-4">
        <li><strong>Reflect on God's Generosity:</strong> Regularly take time to thank God for His countless gifts, from salvation to daily provision.</li>
        <li><strong>Pray for a Generous Spirit:</strong> Ask God to replace any fear or reluctance with a spirit of joy and willingness to give.</li>
        <li><strong>Start Small and Be Consistent:</strong> You don't have to start with large amounts. The habit of consistent, joyful giving is what transforms the heart.</li>
      </ul>
      <p>Ultimately, the art of graceful giving is about aligning our hearts with God's. It's about finding joy in blessing others and trusting that He will provide for all our needs. As we practice this, we not only make a difference in the lives of others but also experience a deeper, more fulfilling relationship with God.</p>
    `,
    tags: ['Generosity', 'Stewardship', 'Faith'],
  },
  {
    id: 3,
    created_at: new Date('2023-10-29').toISOString(),
    slug: 'the-power-of-community',
    title: 'The Power of Community',
    author: 'Sarah Chen',
    summary: 'We are created for connection. This post explores why Christian community is not just a nice-to-have, but an essential part of a thriving faith journey.',
    imageUrl: 'https://images.unsplash.com/photo-1529303863833-2a7a5186b2b7?auto=format&fit=crop&w=800&q=80',
    content: `
      <p class="mb-4">"For where two or three gather in my name, there am I with them." - Matthew 18:20. This powerful promise from Jesus highlights a foundational truth of our faith: we are not meant to walk it alone. Christian community is the bedrock upon which we build our spiritual lives, finding strength, encouragement, and accountability in one another.</p>
      <p class="mb-4">In a world that often promotes individualism, the church stands as a counter-cultural testament to the power of togetherness. It's in fellowship that we experience the tangible love of Christ through the actions of our brothers and sisters. It's where we can share our burdens, celebrate our victories, and grow together in our understanding of God's Word.</p>
      <h3 class="text-2xl font-serif text-zion-maroon mt-6 mb-3">Why is Community So Vital?</h3>
      <ul class="list-disc list-inside space-y-2 mb-4">
        <li><strong>Support in Tough Times:</strong> When we face trials, our community is there to lift us up in prayer and provide practical help.</li>
        <li><strong>Accountability and Growth:</strong> Authentic relationships challenge us to live more like Christ and hold us accountable in our walk.</li>
        <li><strong>A Place to Use Your Gifts:</strong> Community provides the perfect context to discover and use the spiritual gifts God has given you to serve others.</li>
        <li><strong>A Witness to the World:</strong> Our unity in Christ is a powerful testimony to a watching world.</li>
      </ul>
    `,
    tags: ['Community', 'Fellowship', 'Connection'],
  },
];

export const leaders: Leader[] = [
  {
    id: 1,
    name: 'Yomi Hassan',
    role: 'Senior Pastor',
    bio: 'Pastor Yomi Hassan is the visionary founder of Zion Trybe, dedicated to raising a new generation of leaders with a deep-rooted faith in Christ.',
    imageUrl: 'https://res.cloudinary.com/drwlwrkbd/image/upload/v1762182001/0Y7A8915_sqh4t2.jpg',
  },
  {
    id: 2,
    name: 'Anu Oyeyemi',
    role: 'Pastor in Charge of Workforce',
    bio: 'Anu is passionate about helping people discover their purpose and find their place in the church family. He oversees all our volunteer teams, ensuring everyone can use their gifts to serve God and others effectively.',
    imageUrl: 'https://res.cloudinary.com/drwlwrkbd/image/upload/v1762182692/pastor_anu_zc15yz.jpg',
  },
  {
    id: 3,
    name: 'Michael Imoh',
    role: 'Assistant Pastor',
    bio: 'Pastor Michael supports the vision of the church by overseeing various ministries and providing pastoral care. He has a heart for discipleship and loves to see people grow deeper in their relationship with Christ.',
    imageUrl: 'https://res.cloudinary.com/drwlwrkbd/image/upload/v1762183057/pastor_mike_lexvqc.jpg',
  },
];

export const attendanceData = [
  { name: 'Jan', Attendance: 120 },
  { name: 'Feb', Attendance: 135 },
  { name: 'Mar', Attendance: 150 },
  { name: 'Apr', Attendance: 145 },
  { name: 'May', Attendance: 160 },
  { name: 'Jun', Attendance: 175 },
];

export const donationsData = [
  { name: 'Jan', Donations: 4500 },
  { name: 'Feb', Donations: 4800 },
  { name: 'Mar', Donations: 5200 },
  { name: 'Apr', Donations: 5100 },
  { name: 'May', Donations: 5500 },
  { name: 'Jun', Donations: 6000 },
];