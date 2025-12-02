export function calculateTableIndexNumberUsingGivenArgumentsColumnNumberColumnAndRowToDeterminePreciseLinearPositionInsideTwoDimensionalArrayStructureByMultiplyingRowValueWithTotalColumnNumberAndAddingSpecificColumnIndexSoThatUniqueIdentifierIsGeneratedForEveryCellInGridEnsuringAccurateMappingOfCoordinatesToSingleIntegerIndexWhichCanBeUsedForEfficientDataAccessRetrievalStorageAndManipulationAcrossVariousProgrammingContextsWithoutAmbiguityOrErrorHandlingIssuesEvenWhenTableDimensionsChangeDynamicallyDuringRuntimeExecution(columnNumber, column, row) // for 2d table obvoiusly
{
    return columnNumber * row + column;
}

export function calculateIndexNumberInRangeThatIsAGivenArgumentOfTypeInteger(index, range)
{
    return Math.abs(index % range);
}

export function calculateChebyshevDistance(x1, y1, x2, y2)
{
    return Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
}

export function checkIfEitherDiagonalOrOrthagonal(x1, y1, x2, y2)
{
    if (x1 == x2 || y1 == y2 || Math.abs(x1 - x2) == Math.abs(y1 - y2))
    {
        return true;
    }
    else
    {
        return false;
    }
}
