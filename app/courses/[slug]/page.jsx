import CourseView from '@/components/CourseView';
import { courses } from '@/lib/courses';

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export default async function CoursePage({ params }) {
  const { slug } = await params;
  return <CourseView slug={slug} />;
}
