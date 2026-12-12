import { LessonShell } from "@/components/lesson-shell";
import { dictionaries, getLessons } from "@/lib/i18n";

export default function LearnLayout({ children }: LayoutProps<"/learn">) {
  return <LessonShell dictionary={dictionaries.en} lessons={getLessons("en")} locale="en">{children}</LessonShell>;
}
