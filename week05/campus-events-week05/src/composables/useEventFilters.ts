import { computed, ref, type Ref } from "vue";
import type { CampusEvent, Category } from "../types";

export function useEventFilters(events: Ref<CampusEvent[]>) {
  const search = ref("");
  const category = ref<Category | "all">("all");

  const visible = computed(() => {
    const keyword = search.value.trim().toLowerCase();

    return events.value.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(keyword) ||
        event.location.toLowerCase().includes(keyword);

      const matchesCategory =
        category.value === "all" ||
        event.category === category.value;

      return matchesSearch && matchesCategory;
    });
  });

  return { search, category, visible };
}