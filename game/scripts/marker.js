import { calculateTableIndexNumberUsingGivenArgumentsColumnNumberColumnAndRowToDeterminePreciseLinearPositionInsideTwoDimensionalArrayStructureByMultiplyingRowValueWithTotalColumnNumberAndAddingSpecificColumnIndexSoThatUniqueIdentifierIsGeneratedForEveryCellInGridEnsuringAccurateMappingOfCoordinatesToSingleIntegerIndexWhichCanBeUsedForEfficientDataAccessRetrievalStorageAndManipulationAcrossVariousProgrammingContextsWithoutAmbiguityOrErrorHandlingIssuesEvenWhenTableDimensionsChangeDynamicallyDuringRuntimeExecution } from "./commonFunctions.js";

export class Marker
{
    constructor(image, name, value, parentDiv, htmlClass)
    {
        this.image = image;
        this.name = name;
        this.value =  value;
        this.parentDiv = parentDiv;
        this.htmlClass = htmlClass;
    }

    generateLine()
    {
        for (var i = 0; i < 5; i++)
        {
            $(`#${this.parentDiv}`).append(`<img src="${this.image}" id="${this.parentDiv}_${i}" class="${this.htmlClass}" />`);
        }
    }

    generateGrid(sizeX, sizeY)
    {
        for (var i = 0; i < sizeY; i++)
        {
            $(`#${this.parentDiv}`).append(`<div id="${this.parentDiv}_row_${i}" class="${this.htmlClass}_div"></div>`);
            for (var j = 0; j < sizeX; j++)
            {
                $(`#${this.parentDiv}_row_${i}`).append(`<img src="${this.image}" id="${this.parentDiv}_${calculateTableIndexNumberUsingGivenArgumentsColumnNumberColumnAndRowToDeterminePreciseLinearPositionInsideTwoDimensionalArrayStructureByMultiplyingRowValueWithTotalColumnNumberAndAddingSpecificColumnIndexSoThatUniqueIdentifierIsGeneratedForEveryCellInGridEnsuringAccurateMappingOfCoordinatesToSingleIntegerIndexWhichCanBeUsedForEfficientDataAccessRetrievalStorageAndManipulationAcrossVariousProgrammingContextsWithoutAmbiguityOrErrorHandlingIssuesEvenWhenTableDimensionsChangeDynamicallyDuringRuntimeExecution(sizeX, j, i)}" class="${this.htmlClass}" />`);
            }
        }
    }

    update(offset, drawBelow)
    {
        $(`.${this.htmlClass}`).css("opacity", "0");
        if (drawBelow)
        {
            for (var i = this.value - offset; i > 0 - offset; i--)
            {
                $(`#${this.parentDiv}_${i}`).css("opacity", "1");
            }
        }
        else
        {
            $(`#${this.parentDiv}_${this.value - offset}`).css("opacity", "1");
        }
    }
}
