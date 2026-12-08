import Arrow from "./arrow.js"
import Chart from "./chart.js"
import pickRandom from "./inputs.js"
import Diamond from "./shapes/diamond.js"
import Parallelogram from "./shapes/parallelogram.js"
import Rectangle from "./shapes/rectangle.js"
import type Shape from "./shapes/shape.js"

const canvas = document.getElementById('canvas') as HTMLCanvasElement
const ctx = canvas.getContext('2d') as CanvasRenderingContext2D

function resizeCanvas() {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
}

window.addEventListener('resize', (e) => {
    resizeCanvas()
})

resizeCanvas()

export const shapes: Shape[] = []
export const arrows: Arrow[] = []

let c = new Chart()
c.generateChart(canvas)

function main() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    /*
    :::    ::: :::::::::  :::::::::      ::: ::::::::::: ::::::::::
    :+:    :+: :+:    :+: :+:    :+:   :+: :+:   :+:     :+:
    +:+    +:+ +:+    +:+ +:+    +:+  +:+   +:+  +:+     +:+
    +#+    +:+ +#++:++#+  +#+    +:+ +#++:++#++: +#+     +#++:++#
    +#+    +#+ +#+        +#+    +#+ +#+     +#+ +#+     +#+
    #+#    #+# #+#        #+#    #+# #+#     #+# #+#     #+#
     ########  ###        #########  ###     ### ###     ##########
    */

    for (let shape of shapes) shape.update()
    for (let arrow of arrows) arrow.update()

    /*
    :::::::::  :::::::::      :::     :::       :::
    :+:    :+: :+:    :+:   :+: :+:   :+:       :+:
    +:+    +:+ +:+    +:+  +:+   +:+  +:+       +:+
    +#+    +:+ +#++:++#:  +#++:++#++: +#+  +:+  +#+
    +#+    +#+ +#+    +#+ +#+     +#+ +#+ +#+#+ +#+
    #+#    #+# #+#    #+# #+#     #+#  #+#+# #+#+#
    #########  ###    ### ###     ###   ###   ###
    */

    for (let shape of shapes) {
        // shape.drawBorder(ctx)
        shape.draw(ctx)
    }

    for (let arrow of arrows) {
        arrow.draw(ctx)
    }

    requestAnimationFrame(main)
}

main()