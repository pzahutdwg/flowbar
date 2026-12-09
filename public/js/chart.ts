import Arrow from "./arrow.js"
import pickRandom from "./inputs.js"
import Diamond from "./shapes/diamond.js"
import Parallelogram from "./shapes/parallelogram.js"
import Rectangle from "./shapes/rectangle.js"
import type Shape from "./shapes/shape.js"

export default class Chart {
    length = 8 // Number of layers to the chart
    maxWidth = 4 // Max amt of shapes that can be in a layer
    shapeW = 100
    shapeH = 50
    padding = 50
    layers: Shape[][] = []
    connectedShapes: Shape[] = []

    generateChart(canvas: HTMLCanvasElement) {
        let y = this.padding
        let shapesInLayer = 1

        // Make shapes
        for (let layer = 0; layer < this.length; layer++) {
            this.layers.push([])

            let layerWidth = (this.shapeW * shapesInLayer) + this.padding * (shapesInLayer - 1)
            let layerStartX = canvas.width / 2 - layerWidth / 2

            let diamondsInLayer = 0

            for (let i = 0; i < shapesInLayer; i++) {
                let x = layerStartX + this.shapeW * i + this.padding * i

                let choice = shapesInLayer >= this.maxWidth - 1 ? nonDiamond[Math.floor(Math.random() * 2)]! : shapes[Math.floor(Math.random() * 3)]!
                let shape = new choice(x, y, this.shapeW, this.shapeH, '')

                if (shape.type === 'diamond') diamondsInLayer++
                shape.text = pickRandom(shape.type as "diamond" | "rectangle" | "pill" | "parallelogram")

                this.layers[layer]!.push(shape)
            }

            shapesInLayer += diamondsInLayer
            y += this.padding + this.shapeH
        }

        // Make arrows
        for (let layer of this.layers) {
            for (let shape of layer) {

                let underLayer = this.layers[this.layers.indexOf(layer) + 1]
                let target = layer.indexOf(shape)

                if (!underLayer) return

                let arr = new Arrow()

                if (shape.type === 'diamond') {
                    arr.outOf(shape, 'left')
                    while (this.connectedShapes.includes(underLayer[target]!)) target++
                    arr.pointTo(underLayer[target]!, 'top')
                    this.connectedShapes.push(underLayer[target]!)

                    arr = new Arrow()
                    arr.outOf(shape, 'right')
                    while (this.connectedShapes.includes(underLayer[target]!)) target++
                    arr.pointTo(underLayer[target]!, 'top')
                    this.connectedShapes.push(underLayer[target]!)
                }

                else {
                    arr.outOf(shape, 'bottom')
                    while (this.connectedShapes.includes(underLayer[target]!)) target++
                    arr.pointTo(underLayer[target]!, 'top')
                    this.connectedShapes.push(underLayer[target]!)
                }

            }
        }
    }
}

let shapes = [Diamond, Parallelogram, Rectangle]
let nonDiamond = [Parallelogram, Rectangle]