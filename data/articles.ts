export interface Article {
  title: string
  /** Full article URL (e.g. LinkedIn). Leave empty for a placeholder. */
  url: string
  /** Display date, e.g. "May 27, 2025". */
  date: string
  /** Image in public/images/articles/, e.g. "/images/articles/etcd-backup.png". Optional. */
  thumbnail?: string
}

// Newest first.
export const articles: Article[] = [
  {
    title: "Everything you need to know about Kubernetes clusters lifecycle for CKA exam",
    url: "https://www.linkedin.com/pulse/everything-you-need-know-kubernetes-clusters-cka-exam-puru-tuladhar-dpeuc",
    date: "December 3, 2026",
    thumbnail: "/images/articles/kubeadm-upgrade-cluster-etcd.jpg",
  },
  {
    title: "Kubeadm: Everything you need to know to create a Kubernetes cluster for CKA exam",
    url: "https://www.linkedin.com/pulse/kubeadm-everything-you-need-know-create-kubernetes-cluster-tuladhar-4wdwc",
    date: "December 1, 2026",
    thumbnail: "/images/articles/kubeadm-create-kubernetes-cluster.jpg",
  },
  {
    title: "Mini CKA mock exams: bite-sized practice on real clusters",
    url: "https://www.linkedin.com/posts/ptuladhar3_kubernetes-cka-devops-activity-7486315857342734336-ADPs",
    date: "July 24, 2026",
    thumbnail: "/images/articles/mini-cka-mock-exam.jpg",
  },
  {
    title: "A first-timer's beginner guide to scheduling your CKA certification exam",
    url: "https://www.linkedin.com/pulse/first-timers-beginner-guide-scheduling-your-cka-exam-puru-tuladhar-xi91c",
    date: "May 22, 2026",
    thumbnail: "/images/articles/cka-exam-scheduling-guide.jpg",
  },
]
