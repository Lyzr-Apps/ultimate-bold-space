'use client'

import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogAction } from '@/components/ui/alert-dialog'
import { Download, Upload, ChevronLeft, Clock, CheckCircle2, AlertCircle } from 'lucide-react'

// Mock data for claims
const mockClaims = [
  {
    id: 'CLM-2024-001',
    policyNumber: 'POL-12345',
    submissionDate: '2024-01-20',
    claimType: 'Medical',
    claimAmount: 5000,
    status: 'Analyzed',
    riskLevel: 'HIGH',
    riskScore: 68,
    description: 'Emergency room visit and hospitalization'
  },
  {
    id: 'CLM-2024-002',
    policyNumber: 'POL-67890',
    submissionDate: '2024-01-19',
    claimType: 'Property',
    claimAmount: 2500,
    status: 'Analyzed',
    riskLevel: 'MEDIUM',
    riskScore: 45,
    description: 'Water damage to residential property'
  },
  {
    id: 'CLM-2024-003',
    policyNumber: 'POL-54321',
    submissionDate: '2024-01-18',
    claimType: 'Auto',
    claimAmount: 1800,
    status: 'Analyzed',
    riskLevel: 'LOW',
    riskScore: 22,
    description: 'Minor collision damage'
  },
  {
    id: 'CLM-2024-004',
    policyNumber: 'POL-11111',
    submissionDate: '2024-01-21',
    claimType: 'Medical',
    claimAmount: 8500,
    status: 'Processing',
    riskLevel: null,
    riskScore: null,
    description: 'Surgical procedure and post-operative care'
  },
  {
    id: 'CLM-2024-005',
    policyNumber: 'POL-99999',
    submissionDate: '2024-01-17',
    claimType: 'Property',
    claimAmount: 15000,
    status: 'Analyzed',
    riskLevel: 'HIGH',
    riskScore: 78,
    description: 'Fire damage assessment'
  }
]

// Mock analysis results
const mockAnalysisResults = {
  'CLM-2024-001': {
    claimId: 'CLM-2024-001',
    processingStatus: 'COMPLETED',
    claimSummary: {
      policyNumber: 'POL-12345',
      claimType: 'Medical',
      claimAmount: 5000,
      submissionDate: '2024-01-20'
    },
    policyAnalysis: {
      complianceStatus: 'COMPLIANT',
      coverageType: 'Medical',
      coverageLimit: 50000,
      deductible: 500,
      coInsurancePercentage: 20,
      policyFindings: [
        'Claim falls within covered medical services',
        'All required documentation provided',
        'Deductible has been met for this policy year',
        'Emergency services are fully covered at 100%'
      ],
      anomaliesDetected: [
        'Claim amount is 15% above average for this claim type',
        'Emergency room visit - authorization not required for emergencies'
      ],
      relevantPolicies: [
        'Medical Coverage Policy v2.3',
        'Emergency Services Procedure v1.1'
      ]
    },
    riskAssessment: {
      riskScore: 68,
      riskLevel: 'HIGH',
      riskColor: 'red',
      confidence: 0.88,
      topRiskFactors: [
        {
          factor: 'Claim Amount',
          contribution: 25,
          description: 'Claim amount is 15% above average'
        },
        {
          factor: 'Anomalies Detected',
          contribution: 20,
          description: '2 anomalies flagged during analysis'
        },
        {
          factor: 'Policy Compliance',
          contribution: 5,
          description: 'Compliant with all policy requirements'
        }
      ]
    },
    recommendedActions: [
      'Flag for manual review due to high risk score',
      'Verify claim amount justification with provider',
      'Request additional documentation for anomalies',
      'Confirm emergency room authorization procedures followed'
    ]
  },
  'CLM-2024-002': {
    claimId: 'CLM-2024-002',
    processingStatus: 'COMPLETED',
    claimSummary: {
      policyNumber: 'POL-67890',
      claimType: 'Property',
      claimAmount: 2500,
      submissionDate: '2024-01-19'
    },
    policyAnalysis: {
      complianceStatus: 'COMPLIANT',
      coverageType: 'Property Damage',
      coverageLimit: 100000,
      deductible: 1000,
      coInsurancePercentage: 10,
      policyFindings: [
        'Water damage is covered under standard property policy',
        'Deductible applies - claim amount exceeds deductible',
        'Required inspection documentation provided',
        'Claim within coverage limits'
      ],
      anomaliesDetected: [
        'Water damage claim - standard risk profile',
        'Claim submitted within required timeframe'
      ],
      relevantPolicies: [
        'Property Coverage Policy v3.1',
        'Water Damage Claims Procedure v2.0'
      ]
    },
    riskAssessment: {
      riskScore: 45,
      riskLevel: 'MEDIUM',
      riskColor: 'yellow',
      confidence: 0.92,
      topRiskFactors: [
        {
          factor: 'Claim Amount',
          contribution: 15,
          description: 'Moderate claim amount within typical range'
        },
        {
          factor: 'Documentation Completeness',
          contribution: 8,
          description: 'All required documents provided'
        },
        {
          factor: 'Policy Compliance',
          contribution: 10,
          description: 'Compliant with all policy requirements'
        }
      ]
    },
    recommendedActions: [
      'Approve claim pending final inspection verification',
      'Apply standard deductible of $1,000',
      'Process payment at 90% coverage rate'
    ]
  },
  'CLM-2024-003': {
    claimId: 'CLM-2024-003',
    processingStatus: 'COMPLETED',
    claimSummary: {
      policyNumber: 'POL-54321',
      claimType: 'Auto',
      claimAmount: 1800,
      submissionDate: '2024-01-18'
    },
    policyAnalysis: {
      complianceStatus: 'COMPLIANT',
      coverageType: 'Collision',
      coverageLimit: 50000,
      deductible: 500,
      coInsurancePercentage: 0,
      policyFindings: [
        'Collision damage fully covered',
        'Claim amount within typical range for minor collisions',
        'All required documentation provided',
        'Vehicle inspection completed'
      ],
      anomaliesDetected: [],
      relevantPolicies: [
        'Auto Coverage Policy v4.2',
        'Collision Claims Procedure v2.5'
      ]
    },
    riskAssessment: {
      riskScore: 22,
      riskLevel: 'LOW',
      riskColor: 'green',
      confidence: 0.95,
      topRiskFactors: [
        {
          factor: 'Claim Amount',
          contribution: 5,
          description: 'Low claim amount typical for minor collisions'
        },
        {
          factor: 'Policy Compliance',
          contribution: 3,
          description: 'Compliant with all policy requirements'
        },
        {
          factor: 'Documentation Completeness',
          contribution: 4,
          description: 'Complete documentation provided'
        }
      ]
    },
    recommendedActions: [
      'Approve claim for payment',
      'Apply deductible of $500',
      'Release payment for repair estimate'
    ]
  },
  'CLM-2024-005': {
    claimId: 'CLM-2024-005',
    processingStatus: 'COMPLETED',
    claimSummary: {
      policyNumber: 'POL-99999',
      claimType: 'Property',
      claimAmount: 15000,
      submissionDate: '2024-01-17'
    },
    policyAnalysis: {
      complianceStatus: 'COMPLIANT',
      coverageType: 'Fire Damage',
      coverageLimit: 100000,
      deductible: 1000,
      coInsurancePercentage: 5,
      policyFindings: [
        'Fire damage is fully covered under property policy',
        'Claim amount within coverage limits',
        'All required fire investigation reports provided',
        'Reconstruction documentation complete'
      ],
      anomaliesDetected: [
        'Fire loss is significant but within normal parameters',
        'Multiple property items claimed - requires detailed inventory'
      ],
      relevantPolicies: [
        'Property Coverage Policy v3.1',
        'Fire Damage Claims Procedure v3.0'
      ]
    },
    riskAssessment: {
      riskScore: 78,
      riskLevel: 'HIGH',
      riskColor: 'red',
      confidence: 0.85,
      topRiskFactors: [
        {
          factor: 'Claim Amount',
          contribution: 40,
          description: 'High claim amount for property damage'
        },
        {
          factor: 'Claim Frequency',
          contribution: 15,
          description: 'Review property loss history'
        },
        {
          factor: 'Documentation',
          contribution: 12,
          description: 'Complex multi-item claim requires verification'
        }
      ]
    },
    recommendedActions: [
      'Flag for senior adjuster review due to high claim amount',
      'Request detailed inventory and supporting documentation',
      'Coordinate with loss adjustment firm for inspection',
      'Verify coverage limits have not been exceeded',
      'Request proof of loss documentation'
    ]
  }
}

const getRiskBadgeColor = (level) => {
  if (!level) return 'bg-gray-100 text-gray-800'
  if (level === 'LOW') return 'bg-green-100 text-green-800'
  if (level === 'MEDIUM') return 'bg-yellow-100 text-yellow-800'
  if (level === 'HIGH') return 'bg-red-100 text-red-800'
}

const getStatusIcon = (status) => {
  if (status === 'Processing') return <Clock className="w-4 h-4" />
  if (status === 'Analyzed') return <CheckCircle2 className="w-4 h-4" />
  return <AlertCircle className="w-4 h-4" />
}

const getStatusColor = (status) => {
  if (status === 'Processing') return 'bg-blue-100 text-blue-800'
  if (status === 'Analyzed') return 'bg-green-100 text-green-800'
  return 'bg-orange-100 text-orange-800'
}

function ClaimsDashboard({ onViewResults, onNewClaim }) {
  const [claims, setClaims] = useState(mockClaims)
  const [filteredClaims, setFilteredClaims] = useState(mockClaims)
  const [statusFilter, setStatusFilter] = useState('all')
  const [riskFilter, setRiskFilter] = useState('all')
  const [newClaimId, setNewClaimId] = useState('')
  const [newClaimPolicy, setNewClaimPolicy] = useState('')
  const [newClaimType, setNewClaimType] = useState('')
  const [newClaimAmount, setNewClaimAmount] = useState('')
  const [newClaimDescription, setNewClaimDescription] = useState('')
  const [uploadedFile, setUploadedFile] = useState(null)
  const [processingClaimId, setProcessingClaimId] = useState(null)

  useEffect(() => {
    let filtered = claims
    if (statusFilter !== 'all') {
      filtered = filtered.filter(c => c.status === statusFilter)
    }
    if (riskFilter !== 'all') {
      filtered = filtered.filter(c => c.riskLevel === riskFilter)
    }
    setFilteredClaims(filtered)
  }, [statusFilter, riskFilter, claims])

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
      if (validTypes.includes(file.type) && file.size <= 10 * 1024 * 1024) {
        setUploadedFile(file)
      } else {
        setUploadedFile(null)
        alert('Unsupported file format. Please upload PDF or DOCX (max 10MB)')
      }
    }
  }

  const handleProcessClaim = async () => {
    if (!newClaimId.trim() || !newClaimPolicy.trim() || !newClaimType || !newClaimAmount || !uploadedFile) {
      alert('Please fill all fields and upload a claim document')
      return
    }

    if (!/^[a-zA-Z0-9-]+$/.test(newClaimId)) {
      alert('Claim ID must be alphanumeric')
      return
    }

    if (!/^\d+$/.test(newClaimPolicy)) {
      alert('Policy number must be numeric')
      return
    }

    setProcessingClaimId(newClaimId)

    try {
      // Call the Claims Processing Manager Agent
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Process this claim: Claim ID: ${newClaimId}, Policy Number: ${newClaimPolicy}, Claim Type: ${newClaimType}, Claim Amount: $${newClaimAmount}, Description: ${newClaimDescription}`,
          agent_id: '6925c370eb6b7de42273ff88'
        })
      })

      const data = await response.json()

      if (data.success && data.response) {
        // Extract analysis results from agent response
        let analysisData = data.response

        // Handle case where response might be a string that needs parsing
        if (typeof analysisData === 'string') {
          try {
            analysisData = JSON.parse(analysisData)
          } catch {
            // Use default mock data if parsing fails
            analysisData = mockAnalysisResults[newClaimId] || {
              claimId: newClaimId,
              riskAssessment: { riskScore: 50, riskLevel: 'MEDIUM', riskColor: 'yellow', confidence: 0.8 },
              policyAnalysis: { complianceStatus: 'COMPLIANT', policyFindings: [] },
              recommendedActions: []
            }
          }
        }

        // Add new claim with results to claims list
        const newClaim = {
          id: newClaimId,
          policyNumber: newClaimPolicy,
          submissionDate: new Date().toISOString().split('T')[0],
          claimType: newClaimType,
          claimAmount: parseFloat(newClaimAmount),
          status: 'Analyzed',
          riskLevel: analysisData.riskAssessment?.riskLevel || 'MEDIUM',
          riskScore: analysisData.riskAssessment?.riskScore || 50,
          description: newClaimDescription
        }

        setClaims([newClaim, ...claims])

        // View results for the new claim
        onViewResults(newClaimId, analysisData)

        // Reset form
        setNewClaimId('')
        setNewClaimPolicy('')
        setNewClaimType('')
        setNewClaimAmount('')
        setNewClaimDescription('')
        setUploadedFile(null)
      }
    } catch (error) {
      console.error('Error processing claim:', error)
      alert('Error processing claim. Please try again.')
    } finally {
      setProcessingClaimId(null)
    }
  }

  const handleViewResults = (claimId) => {
    const analysis = mockAnalysisResults[claimId]
    if (analysis) {
      onViewResults(claimId, analysis)
    }
  }

  return (
    <div className="space-y-6">
      {/* New Claim Submission Card */}
      <Card className="border-2 border-blue-200">
        <CardHeader className="bg-blue-50">
          <CardTitle className="text-lg">Submit New Claim</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {/* File Upload Zone */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition">
              <label className="cursor-pointer">
                <div className="flex flex-col items-center gap-2">
                  <Upload className="w-8 h-8 text-gray-400" />
                  <span className="text-sm font-medium text-gray-700">
                    {uploadedFile ? uploadedFile.name : 'Drag and drop or click to upload'}
                  </span>
                  <span className="text-xs text-gray-500">PDF or DOCX (max 10MB)</span>
                </div>
                <input type="file" className="hidden" accept=".pdf,.docx" onChange={handleFileUpload} />
              </label>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Claim ID</label>
                <Input
                  placeholder="e.g., CLM-2024-001"
                  value={newClaimId}
                  onChange={(e) => setNewClaimId(e.target.value)}
                  className="text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Policy Number</label>
                <Input
                  placeholder="e.g., 12345"
                  value={newClaimPolicy}
                  onChange={(e) => setNewClaimPolicy(e.target.value)}
                  className="text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Claim Type</label>
                <Select value={newClaimType} onValueChange={setNewClaimType}>
                  <SelectTrigger className="text-sm">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Medical">Medical</SelectItem>
                    <SelectItem value="Property">Property</SelectItem>
                    <SelectItem value="Auto">Auto</SelectItem>
                    <SelectItem value="Liability">Liability</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Claim Amount</label>
                <Input
                  placeholder="e.g., 5000"
                  type="number"
                  value={newClaimAmount}
                  onChange={(e) => setNewClaimAmount(e.target.value)}
                  className="text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Description</label>
              <Textarea
                placeholder="Claim description and details"
                value={newClaimDescription}
                onChange={(e) => setNewClaimDescription(e.target.value)}
                className="text-sm min-h-[80px]"
              />
            </div>

            <Button
              onClick={handleProcessClaim}
              disabled={processingClaimId !== null}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              {processingClaimId ? 'Processing...' : 'Process Claim'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Filter Bar */}
      <div className="flex gap-4">
        <div className="flex-1">
          <label className="text-sm font-medium text-gray-700 block mb-1">Status</label>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="Processing">Processing</SelectItem>
              <SelectItem value="Analyzed">Analyzed</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1">
          <label className="text-sm font-medium text-gray-700 block mb-1">Risk Level</label>
          <Select value={riskFilter} onValueChange={setRiskFilter}>
            <SelectTrigger className="text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Risk Levels</SelectItem>
              <SelectItem value="LOW">Low Risk</SelectItem>
              <SelectItem value="MEDIUM">Medium Risk</SelectItem>
              <SelectItem value="HIGH">High Risk</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Claims List */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900">Claims ({filteredClaims.length})</h3>
        {filteredClaims.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-gray-500">No claims found</p>
          </Card>
        ) : (
          filteredClaims.map(claim => (
            <Card key={claim.id} className="hover:shadow-md transition">
              <CardContent className="p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-gray-900">{claim.id}</h4>
                      <Badge variant="outline" className={`text-xs ${getStatusColor(claim.status)}`}>
                        <span className="flex items-center gap-1">
                          {getStatusIcon(claim.status)}
                          {claim.status}
                        </span>
                      </Badge>
                      {claim.riskLevel && (
                        <Badge variant="outline" className={`text-xs ${getRiskBadgeColor(claim.riskLevel)}`}>
                          {claim.riskLevel} Risk {claim.riskScore && `(${claim.riskScore})`}
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>Policy: {claim.policyNumber} | Type: {claim.claimType} | Amount: ${claim.claimAmount.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">Submitted: {claim.submissionDate}</p>
                    </div>
                  </div>
                  {claim.status === 'Analyzed' && (
                    <Button
                      onClick={() => handleViewResults(claim.id)}
                      variant="outline"
                      size="sm"
                      className="text-blue-600 border-blue-300 hover:bg-blue-50"
                    >
                      View Results
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

function ClaimResultsScreen({ claimData, onBack }) {
  const [actionConfirm, setActionConfirm] = useState(null)
  const [selectedAction, setSelectedAction] = useState(null)

  const handleAction = (action) => {
    setSelectedAction(action)
    setActionConfirm(action)
  }

  const confirmAction = () => {
    alert(`Claim ${selectedAction.action} confirmed for ${claimData.claimId}`)
    setActionConfirm(null)
    setSelectedAction(null)
    onBack()
  }

  const downloadReport = () => {
    const reportText = `
CLAIM ANALYSIS REPORT
====================
Claim ID: ${claimData.claimId}
Status: ${claimData.processingStatus}
Generated: ${new Date().toLocaleString()}

CLAIM SUMMARY
-------------
Policy Number: ${claimData.claimSummary.policyNumber}
Claim Type: ${claimData.claimSummary.claimType}
Claim Amount: $${claimData.claimSummary.claimAmount}
Submission Date: ${claimData.claimSummary.submissionDate}

POLICY ANALYSIS
---------------
Compliance Status: ${claimData.policyAnalysis.complianceStatus}
Coverage Type: ${claimData.policyAnalysis.coverageType}
Coverage Limit: $${claimData.policyAnalysis.coverageLimit}
Deductible: $${claimData.policyAnalysis.deductible}
Co-Insurance: ${claimData.policyAnalysis.coInsurancePercentage}%

Policy Findings:
${claimData.policyAnalysis.policyFindings.map((f, i) => `${i + 1}. ${f}`).join('\n')}

Anomalies Detected:
${claimData.policyAnalysis.anomaliesDetected.length > 0 ? claimData.policyAnalysis.anomaliesDetected.map((a, i) => `${i + 1}. ${a}`).join('\n') : 'None'}

Relevant Policies:
${claimData.policyAnalysis.relevantPolicies.map((p, i) => `${i + 1}. ${p}`).join('\n')}

RISK ASSESSMENT
---------------
Risk Score: ${claimData.riskAssessment.riskScore}/100
Risk Level: ${claimData.riskAssessment.riskLevel}
Confidence: ${(claimData.riskAssessment.confidence * 100).toFixed(0)}%

Risk Factors:
${claimData.riskAssessment.topRiskFactors.map((f, i) => `${i + 1}. ${f.factor} (${f.contribution}% contribution)\n   ${f.description}`).join('\n')}

RECOMMENDED ACTIONS
-------------------
${claimData.recommendedActions.map((a, i) => `${i + 1}. ${a}`).join('\n')}
    `
    const blob = new Blob([reportText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `claim-report-${claimData.claimId}.txt`
    a.click()
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button onClick={onBack} variant="outline" size="sm" className="gap-1">
          <ChevronLeft className="w-4 h-4" />
          Back to Dashboard
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{claimData.claimId}</h1>
          <p className="text-sm text-gray-600">Breadcrumb: Dashboard / {claimData.claimId}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column - Analysis */}
        <div className="col-span-2 space-y-4">
          {/* Analysis Panel */}
          <Card>
            <CardHeader className="bg-gray-50">
              <CardTitle className="text-base">Policy Analysis</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="bg-blue-50 p-4 rounded border border-blue-200">
                <h4 className="font-semibold text-sm text-gray-900 mb-2">Compliance Status</h4>
                <Badge className="bg-green-100 text-green-800">{claimData.policyAnalysis.complianceStatus}</Badge>
              </div>

              <div>
                <h4 className="font-semibold text-sm text-gray-900 mb-2">Coverage Details</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-600">Coverage Type:</span>
                    <p className="font-medium">{claimData.policyAnalysis.coverageType}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Coverage Limit:</span>
                    <p className="font-medium">${claimData.policyAnalysis.coverageLimit.toLocaleString()}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Deductible:</span>
                    <p className="font-medium">${claimData.policyAnalysis.deductible}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Co-Insurance:</span>
                    <p className="font-medium">{claimData.policyAnalysis.coInsurancePercentage}%</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-sm text-gray-900 mb-2">Policy Findings</h4>
                <ul className="space-y-1 text-sm">
                  {claimData.policyAnalysis.policyFindings.map((finding, idx) => (
                    <li key={idx} className="flex gap-2 text-gray-700">
                      <span className="text-blue-600">•</span>
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {claimData.policyAnalysis.anomaliesDetected.length > 0 && (
                <div className="bg-yellow-50 p-4 rounded border border-yellow-200">
                  <h4 className="font-semibold text-sm text-gray-900 mb-2">Anomalies Detected</h4>
                  <ul className="space-y-1 text-sm">
                    {claimData.policyAnalysis.anomaliesDetected.map((anomaly, idx) => (
                      <li key={idx} className="flex gap-2 text-gray-700">
                        <span className="text-yellow-600">⚠</span>
                        <span>{anomaly}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="font-semibold text-sm text-gray-900 mb-2">Relevant Policies</h4>
                <div className="space-y-1 text-sm">
                  {claimData.policyAnalysis.relevantPolicies.map((policy, idx) => (
                    <div key={idx} className="bg-gray-100 p-2 rounded text-gray-700">
                      {policy}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Risk Assessment */}
        <div className="space-y-4">
          {/* Risk Score Card */}
          <Card className={`border-2 ${
            claimData.riskAssessment.riskLevel === 'HIGH' ? 'border-red-200 bg-red-50' :
            claimData.riskAssessment.riskLevel === 'MEDIUM' ? 'border-yellow-200 bg-yellow-50' :
            'border-green-200 bg-green-50'
          }`}>
            <CardContent className="pt-6">
              <div className="text-center mb-4">
                <div className="w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4" style={{
                  background: claimData.riskAssessment.riskLevel === 'HIGH' ? '#fee2e2' :
                    claimData.riskAssessment.riskLevel === 'MEDIUM' ? '#fef3c7' :
                    '#dcfce7',
                  border: `3px solid ${
                    claimData.riskAssessment.riskLevel === 'HIGH' ? '#dc2626' :
                    claimData.riskAssessment.riskLevel === 'MEDIUM' ? '#d97706' :
                    '#16a34a'
                  }`
                }}>
                  <div>
                    <p className="text-3xl font-bold" style={{
                      color: claimData.riskAssessment.riskLevel === 'HIGH' ? '#dc2626' :
                        claimData.riskAssessment.riskLevel === 'MEDIUM' ? '#d97706' :
                        '#16a34a'
                    }}>
                      {claimData.riskAssessment.riskScore}
                    </p>
                    <p className="text-xs text-gray-600">/100</p>
                  </div>
                </div>
                <p className="text-lg font-bold text-gray-900 mb-1">
                  {claimData.riskAssessment.riskLevel} RISK
                </p>
                <p className="text-xs text-gray-600">
                  Confidence: {(claimData.riskAssessment.confidence * 100).toFixed(0)}%
                </p>
              </div>

              <div className="border-t pt-4 space-y-2">
                <h4 className="font-semibold text-sm text-gray-900 mb-3">Risk Factors</h4>
                {claimData.riskAssessment.topRiskFactors.map((factor, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-medium text-gray-700">{factor.factor}</span>
                      <span className="text-gray-600">{factor.contribution}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${factor.contribution * 2}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-600">{factor.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recommended Actions Card */}
          <Card>
            <CardHeader className="bg-gray-50">
              <CardTitle className="text-base">Recommended Actions</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              {claimData.recommendedActions.map((action, idx) => (
                <div key={idx} className="text-sm text-gray-700 flex gap-2">
                  <span className="text-blue-600 flex-shrink-0">•</span>
                  <span>{action}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Action Bar */}
      <Card className="bg-gray-50 border-t-2">
        <CardContent className="pt-6 flex gap-3 justify-end">
          <Button onClick={downloadReport} variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Download Report
          </Button>
          <AlertDialog open={actionConfirm === 'reject'} onOpenChange={(open) => !open && setActionConfirm(null)}>
            <AlertDialogTrigger asChild>
              <Button onClick={() => handleAction({ action: 'Reject' })} className="bg-red-600 hover:bg-red-700">
                Reject Claim
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>Reject Claim</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to reject claim {claimData.claimId}? This action cannot be undone.
              </AlertDialogDescription>
              <div className="flex gap-3 justify-end pt-4">
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={confirmAction} className="bg-red-600 hover:bg-red-700">
                  Reject
                </AlertDialogAction>
              </div>
            </AlertDialogContent>
          </AlertDialog>

          <AlertDialog open={actionConfirm === 'review'} onOpenChange={(open) => !open && setActionConfirm(null)}>
            <AlertDialogTrigger asChild>
              <Button onClick={() => handleAction({ action: 'Flag for Review' })} className="bg-yellow-600 hover:bg-yellow-700">
                Flag for Review
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>Flag for Review</AlertDialogTitle>
              <AlertDialogDescription>
                Flag claim {claimData.claimId} for manual review? This will route it to a senior adjuster.
              </AlertDialogDescription>
              <div className="flex gap-3 justify-end pt-4">
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={confirmAction} className="bg-yellow-600 hover:bg-yellow-700">
                  Flag for Review
                </AlertDialogAction>
              </div>
            </AlertDialogContent>
          </AlertDialog>

          <AlertDialog open={actionConfirm === 'approve'} onOpenChange={(open) => !open && setActionConfirm(null)}>
            <AlertDialogTrigger asChild>
              <Button onClick={() => handleAction({ action: 'Approve' })} className="bg-green-600 hover:bg-green-700">
                Approve Claim
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>Approve Claim</AlertDialogTitle>
              <AlertDialogDescription>
                Approve claim {claimData.claimId} for payment processing? Please review all analysis before confirming.
              </AlertDialogDescription>
              <div className="flex gap-3 justify-end pt-4">
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={confirmAction} className="bg-green-600 hover:bg-green-700">
                  Approve
                </AlertDialogAction>
              </div>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  )
}

export default function HomePage() {
  const [currentScreen, setCurrentScreen] = useState('dashboard')
  const [selectedClaim, setSelectedClaim] = useState(null)

  const handleViewResults = (claimId, analysisData) => {
    setSelectedClaim({ id: claimId, data: analysisData })
    setCurrentScreen('results')
  }

  const handleBackToDashboard = () => {
    setCurrentScreen('dashboard')
    setSelectedClaim(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Claims Processing System</h1>
            <p className="text-sm text-gray-600">Intelligent Claim Analysis & Risk Assessment</p>
          </div>
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-sm">CP</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {currentScreen === 'dashboard' ? (
          <Tabs defaultValue="dashboard" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-white mb-6 shadow-sm">
              <TabsTrigger value="dashboard" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="reports" disabled className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                Reports (Coming Soon)
              </TabsTrigger>
            </TabsList>
            <TabsContent value="dashboard">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <ClaimsDashboard
                  onViewResults={handleViewResults}
                  onNewClaim={() => {}}
                />
              </div>
            </TabsContent>
          </Tabs>
        ) : (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <ClaimResultsScreen
              claimData={selectedClaim.data}
              onBack={handleBackToDashboard}
            />
          </div>
        )}
      </div>
    </div>
  )
}
