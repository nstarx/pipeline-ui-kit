import type { PipelineDefinition } from './useGraphLayout';

/**
 * Sample XGBoost training pipeline similar to Kubeflow Pipelines' example.
 * Models a typical ML workflow: ingest -> preprocess -> train -> evaluate -> deploy
 */
export const xgboostPipeline: PipelineDefinition = {
  tasks: [
    // Stage 1: Data Ingestion
    {
      id: 'ingest-data',
      label: 'Ingest Data',
      type: 'execution',
      state: 'COMPLETE',
    },
    {
      id: 'dataset-raw',
      label: 'raw_dataset',
      type: 'artifact',
      state: 'LIVE',
      dependsOn: ['ingest-data'],
    },

    // Stage 2: Data Validation
    {
      id: 'validate-data',
      label: 'Validate Data',
      type: 'execution',
      state: 'COMPLETE',
      dependsOn: ['dataset-raw'],
    },

    // Stage 3: Preprocessing (sub-pipeline)
    {
      id: 'preprocess-pipeline',
      label: 'Preprocess Pipeline',
      type: 'subdag',
      state: 'COMPLETE',
      dependsOn: ['validate-data'],
    },
    {
      id: 'preprocessed-data',
      label: 'preprocessed_data',
      type: 'artifact',
      state: 'LIVE',
      dependsOn: ['preprocess-pipeline'],
    },

    // Stage 4: Split data
    {
      id: 'split-data',
      label: 'Split Train/Test',
      type: 'execution',
      state: 'COMPLETE',
      dependsOn: ['preprocessed-data'],
    },
    {
      id: 'train-split',
      label: 'train_split',
      type: 'artifact',
      state: 'LIVE',
      dependsOn: ['split-data'],
    },
    {
      id: 'test-split',
      label: 'test_split',
      type: 'artifact',
      state: 'LIVE',
      dependsOn: ['split-data'],
    },

    // Stage 5: Train XGBoost
    {
      id: 'train-xgboost',
      label: 'Train XGBoost Model',
      type: 'execution',
      state: 'RUNNING',
      dependsOn: ['train-split'],
    },
    {
      id: 'model-artifact',
      label: 'xgboost_model',
      type: 'artifact',
      dependsOn: ['train-xgboost'],
    },

    // Stage 6: Evaluate Model
    {
      id: 'evaluate-model',
      label: 'Evaluate Model',
      type: 'execution',
      state: 'PENDING',
      dependsOn: ['model-artifact', 'test-split'],
    },
    {
      id: 'metrics-artifact',
      label: 'evaluation_metrics',
      type: 'artifact',
      dependsOn: ['evaluate-model'],
    },

    // Stage 7: Deploy (conditional)
    {
      id: 'deploy-model',
      label: 'Deploy to Serving',
      type: 'execution',
      dependsOn: ['metrics-artifact'],
    },
  ],
};
