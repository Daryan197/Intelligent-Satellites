export type Classification = 'normal' | 'smoke' | 'fire'
export type ModelPrecision = 'FP32' | 'INT8'
export type ProtectionTechnique = 'none' | 'weight-clipping' | 'redundancy'
export type FaultInjectionMode = 'random' | 'targeted'

export interface ModelInfo {
  id: string
  name: string
  architecture: string
  precision: ModelPrecision
  sizeMB: number
  trained: boolean
}

export interface WildfirePrediction {
  prediction: 'Wildfire' | 'No Wildfire'
  confidence: number
  wildfire_probability: number
  model: string
}

export interface PerformanceMetrics {
  accuracy: number
  precision: number
  recall: number
  wildfireRecall: number
  f1Score: number
  inferenceTimeMs: number
  modelSizeMB: number
  memoryOverheadMB: number
  performanceDegradation: number
}

export interface DetectionResult {
  id: string
  imageUrl: string
  classification: Classification
  confidence: number
  timestamp: string
  latitude?: number
  longitude?: number
}

export interface ExperimentConfig {
  modelId: string
  bitFlipProbability: number
  bitPositions: number[]
  affectedLayers: string[]
  injectionMode: FaultInjectionMode
  protection: ProtectionTechnique
  randomSeed: number
}

export interface ExperimentResult {
  id: string
  configuration: ExperimentConfig
  injectedBitErrors: number
  baselineMetrics: PerformanceMetrics
  resultingMetrics: PerformanceMetrics
  timestamp: string
  status: 'pending' | 'running' | 'completed' | 'failed'
}
