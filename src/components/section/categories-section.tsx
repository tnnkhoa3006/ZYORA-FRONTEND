import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const categories = [
  {
    id: 1,
    name: "Động vật có vú",
    icon: "🦁",
    count: "2,500+",
    description: "Sư tử, voi, cá voi, gấu trúc và nhiều loài khác",
    color: "bg-primary/10 hover:bg-primary/20 border-primary/20",
  },
  {
    id: 2,
    name: "Chim",
    icon: "🦅",
    count: "10,000+",
    description: "Đại bàng, chim cánh cụt, vẹt và các loài chim khác",
    color: "bg-accent/10 hover:bg-accent/20 border-accent/20",
  },
  {
    id: 3,
    name: "Động vật biển",
    icon: "🐋",
    count: "5,000+",
    description: "Cá heo, cá mập, rùa biển và sinh vật biển",
    color: "bg-chart-2/10 hover:bg-chart-2/20 border-chart-2/20",
  },
  {
    id: 4,
    name: "Bò sát",
    icon: "🦎",
    count: "1,200+",
    description: "Rắn, thằn lằn, cá sấu và các loài bò sát",
    color: "bg-chart-4/10 hover:bg-chart-4/20 border-chart-4/20",
  },
  {
    id: 5,
    name: "Côn trùng",
    icon: "🦋",
    count: "15,000+",
    description: "Bướm, ong, kiến và thế giới côn trùng đa dạng",
    color: "bg-chart-5/10 hover:bg-chart-5/20 border-chart-5/20",
  },
  {
    id: 6,
    name: "Động vật hoang dã",
    icon: "🐅",
    count: "3,000+",
    description: "Hổ, báo, sói và các loài săn mồi khác",
    color: "bg-destructive/10 hover:bg-destructive/20 border-destructive/20",
  },
]

export function CategoriesSection() {
  return (
    <section className="py-16 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sans">Danh mục động vật</h2>
          <p className="text-lg text-muted-foreground font-serif">Khám phá thế giới động vật theo từng nhóm loài</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Card
              key={category.id}
              className={`group cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${category.color}`}
            >
              <CardHeader className="text-center">
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <CardTitle className="text-xl font-bold text-card-foreground font-sans">{category.name}</CardTitle>
                <div className="text-2xl font-bold text-primary font-sans">{category.count}</div>
              </CardHeader>

              <CardContent>
                <p className="text-center text-muted-foreground font-serif">{category.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
