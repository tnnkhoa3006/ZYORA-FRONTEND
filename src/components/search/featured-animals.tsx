import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const featuredAnimals = [
  {
    id: 1,
    name: "Sư tử châu Phi",
    description: "Vua của thảo nguyên với mái tóc uy nghiêm và tiếng gầm vang dội.",
    image: "/majestic-lion-savanna.png",
    habitat: "Thảo nguyên châu Phi",
    status: "Dễ bị tổn thương",
  },
  {
    id: 2,
    name: "Cá heo mũi chai",
    description: "Loài động vật thông minh nhất đại dương với khả năng giao tiếp phức tạp.",
    image: "/placeholder.png",
    habitat: "Đại dương nhiệt đới",
    status: "Ít quan tâm",
  },
  {
    id: 3,
    name: "Gấu trúc khổng lồ",
    description: "Biểu tượng đáng yêu của Trung Quốc với bộ lông đen trắng đặc trưng.",
    image: "/cute-panda-bamboo.png",
    habitat: "Rừng tre Trung Quốc",
    status: "Dễ bị tổn thương",
  },
]

export function FeaturedAnimals() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-sans">Động vật nổi bật</h2>
          <p className="text-lg text-muted-foreground font-serif">
            Khám phá những loài động vật đặc biệt và thú vị nhất
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredAnimals.map((animal) => (
            <Card
              key={animal.id}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card border-border"
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={animal.image || "/placeholder.svg"}
                  alt={animal.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      animal.status === "Dễ bị tổn thương"
                        ? "bg-destructive/20 text-destructive"
                        : "bg-accent/20 text-accent"
                    }`}
                  >
                    {animal.status}
                  </span>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl font-bold text-card-foreground font-sans">{animal.name}</CardTitle>
                <CardDescription className="text-muted-foreground font-serif">📍 {animal.habitat}</CardDescription>
              </CardHeader>

              <CardContent>
                <p className="text-card-foreground mb-4 font-serif">{animal.description}</p>
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                >
                  Tìm hiểu thêm
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
