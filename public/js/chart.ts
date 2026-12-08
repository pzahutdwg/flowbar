import pickRandom from "./inputs.js"
import Diamond from "./shapes/diamond.js"
import Parallelogram from "./shapes/parallelogram.js"
import Rectangle from "./shapes/rectangle.js"

export default class Chart {
    length = 10 // Number of layers to the chart
    shapeW = 100
    shapeH = 50
    padding = 25

    generateChart(canvas: HTMLCanvasElement) {
        let y = this.padding
        let shapesInLayer = 1

        for (let layer = 0; layer < this.length; layer++) {


            let layerWidth = (this.shapeW * shapesInLayer) + this.padding * (shapesInLayer - 1)
            let layerStartX = canvas.width / 2 - layerWidth / 2

            let diamondsInLayer = 0

            for (let i = 0; i < shapesInLayer; i++) {
                let x = layerStartX + this.shapeW * i + this.padding * i

                let choice = shapes[Math.floor(Math.random() * 3)]!
                let shape = new choice(x, y, this.shapeW, this.shapeH, '')

                if (shape.type === 'diamond') diamondsInLayer++
                shape.text = pickRandom(shape.type as "diamond" | "rectangle" | "pill" | "parallelogram")
            }

            shapesInLayer += diamondsInLayer
            y += this.padding + this.shapeH
        }
    }
}

let shapes = [Diamond, Parallelogram, Rectangle]