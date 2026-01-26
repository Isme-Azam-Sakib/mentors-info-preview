
import blogData from './blogs/blogLists.json';

export default function sitemap() {
    const baseUrl = 'https://mentors.com.bd';

    // Static routes
    const routes = [
        '',
        '/about_us',
        '/contact',
        '/branch_details',
        '/batch_schedule',
        '/course-fee',
        '/apply_online',
        '/admission_online',
        '/request_call',
        '/partner',
        '/privacy-policy',
        '/rules-and-regulations',
        '/mission_statement',
        '/events',
        '/corporate_training',
        '/studyabroad',
        '/test-center',
        '/kidsfest',
        '/courses/ielts',
        '/courses/spoken-english',
        '/courses/advanced-writing-course',
        '/courses/grammar_writing',
        '/courses/after_ssc_english',
        '/courses/ged',
        '/courses/iba_bba',
        '/courses/iba_mba',
        '/courses/kids_english',
        '/courses/pte',
        '/courses/sat',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: route === '' ? 1 : 0.8,
    }));

    // Dynamic Blog routes
    // const blogRoutes = blogData.latest_posts.map((post) => ({
    //     url: `${baseUrl}/blogs/${post.slug}`,
    //     lastModified: new Date(post.published_at),
    //     changeFrequency: 'weekly',
    //     priority: 0.7,
    // }));

    return [...routes];
}
