"use client";

import { Card, CardHeader, CardFooter, Text, Button, Badge } from "@fluentui/react-components";
import { motion } from "framer-motion";
import { Course } from "@/types";

interface CourseCardProps {
  course: Course;
  onClick?: (course: Course) => void;
}

export function CourseCard({ course, onClick }: CourseCardProps) {
  const difficultyColors = {
    beginner: { appearance: "success", children: "Beginner" },
    intermediate: { appearance: "warning", children: "Intermediate" },
    advanced: { appearance: "danger", children: "Advanced" },
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick?.(course)}
    >
      <Card className="card-hover cursor-pointer h-full">
        <CardHeader
          header={
            <Text weight="semibold" size="large">
              {course.title}
            </Text>
          }
          description={
            <Badge
              appearance={difficultyColors[course.difficulty].appearance as any}
              color={difficultyColors[course.difficulty].appearance as any}
            >
              {difficultyColors[course.difficulty].children}
            </Badge>
          }
        />
        <Text className="text-gray-600 line-clamp-3">{course.description}</Text>
        <CardFooter>
          <Button appearance="primary" className="w-full">
            {course.status === 'published' ? 'Start Learning' : 'View Details'}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
