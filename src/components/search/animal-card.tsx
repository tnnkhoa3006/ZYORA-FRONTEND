"use client"

import { useState } from "react"
import { ExternalLink, Sparkles, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AIExpansion } from "./ai-expansion"
import { Animal } from "@/types"

interface AnimalCardProps {
  animal: Animal
}

export function AnimalCard({ animal }: AnimalCardProps) {
  const [showAI, setShowAI] = useState(false)

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-0">
        {/* Desktop Layout */}
        <div className="md:flex">
          {/* Image Section */}
          {animal.imageUrl && (
            <div className="md:w-2/5 lg:w-1/3">
              <div className="aspect-video md:aspect-square relative overflow-hidden">
                <img
                  src={animal.imageUrl || "/placeholder.svg"}
                  alt={animal.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
          )}

          {/* Content Section */}
          <div className="flex-1 p-6">
            <div className="space-y-4">
              {/* Title */}
              <h1 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">{animal.name}</h1>

              {/* Scientific Name */}
              {animal.scientificName && animal.scientificName !== animal.name && (
                <p className="text-muted-foreground italic text-lg">{animal.scientificName}</p>
              )}

              {/* Description */}
              <div className="prose prose-gray max-w-none">
                <p className="text-foreground leading-relaxed text-base md:text-lg">{animal.description}</p>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                {animal.habitat && (
                  <div>
                    <span className="font-medium">Môi trường sống:</span> {animal.habitat}
                  </div>
                )}
                {animal.diet && (
                  <div>
                    <span className="font-medium">Chế độ ăn:</span> {animal.diet}
                  </div>
                )}
                {animal.lifespan && (
                  <div>
                    <span className="font-medium">Tuổi thọ:</span> {animal.lifespan}
                  </div>
                )}
                {animal.conservationStatus && (
                  <div>
                    <span className="font-medium">Tình trạng bảo tồn:</span> {animal.conservationStatus}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button variant="outline" asChild className="flex items-center gap-2 bg-transparent">
                  <a href={`https://vi.wikipedia.org/wiki/${encodeURIComponent(animal.name)}`} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" />
                    Xem trên Wikipedia
                  </a>
                </Button>

                <Button
                  onClick={() => setShowAI(!showAI)}
                  className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                >
                  <Sparkles className="w-4 h-4" />
                  Mở rộng thông tin bằng AI
                  {showAI ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* AI Expansion Section */}
        {showAI && (
          <div className="border-t border-border p-6">
            <AIExpansion 
              animalName={animal.name} 
              animalSummary={animal.description} 
            />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
