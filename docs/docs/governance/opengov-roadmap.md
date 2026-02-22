---
title: OpenGov Roadmap
sidebar_position: 4
description: Xode's migration plan to Polkadot OpenGov for enhanced decentralization
---

# OpenGov Roadmap

Xode Blockchain is committed to **progressive decentralization**, with plans to migrate from the current dual-council governance model to **Polkadot OpenGov** — a more sophisticated and community-driven governance framework.

## Why OpenGov?

### Limitations of Current System

While the Treasury Council + Technical Committee model provides efficient decision-making, it has drawbacks:

- **Centralization Risk**: Small council membership creates single points of failure
- **Limited Participation**: Average token holders have minimal direct influence
- **Slow Iteration**: All proposals funnel through the same approval process
- **Binary Voting**: No way to express conviction strength beyond yes/no

### OpenGov Advantages

Polkadot's OpenGov addresses these issues with:

✅ **Specialized Tracks**: Different proposal types (treasury, tech upgrades, marketing) follow separate approval paths  
✅ **Conviction Voting**: Lock tokens longer for stronger vote weight  
✅ **Delegated Voting**: Entrust domain experts without surrendering custody  
✅ **Parallel Processing**: Multiple proposals can run simultaneously  
✅ **Lower Barriers**: Smaller proposals don't need full council approval  

:::info Proven Model
OpenGov has been battle-tested on Kusama and Polkadot relay chains, processing hundreds of proposals efficiently since 2022.
:::

## Migration Phases

### Phase 1: Research & Planning (Q2 2026)

- **OpenGov Study**: Deep dive into Polkadot's implementation
- **Community Input**: Surveys and forums to gauge preferences
- **Parameter Design**: Defining track thresholds and timelines for Xode
- **Risk Assessment**: Identifying potential migration challenges

**Deliverables**: Technical specification document + community feedback report

### Phase 2: Testnet Implementation (Q3 2026)

- **Pallet Integration**: Deploy OpenGov pallets on Xode testnet
- **Track Configuration**: Set up initial governance tracks:
  - 💰 **Small Treasury** (< 10,000 XON): 50% approval, 7-day voting
  - 💰 **Large Treasury** (> 10,000 XON): 60% approval, 14-day voting
  - 🔧 **Technical**: Protocol upgrades, 70% approval, 21-day voting
  - 📣 **Marketing**: Ecosystem promotion, 55% approval, 10-day voting
  - 🚨 **Emergency**: Critical fixes, 80% approval, 24-hour fast-track

- **Simulation Testing**: Run mock proposals with community volunteers
- **Documentation**: Update governance guides and tutorials

**Deliverables**: Functional OpenGov testnet + user guides

### Phase 3: Transition Period (Q4 2026)

- **Soft Launch**: OpenGov runs parallel to council system
- **Gradual Handoff**: Council reduces involvement as community ramps up
- **Training Program**: Educate token holders on conviction voting and delegation
- **Ambassador Network**: Recruit governance experts to guide newcomers

**Deliverables**: 90-day dual-system operation with monthly progress reports

### Phase 4: Full Migration (Q1 2027)

- **Council Sunset**: Treasury and Technical Committees transition to advisory roles
- **Emergency Fallback**: Councils retain veto power for first 6 months
- **Performance Monitoring**: Track proposal throughput and participation rates
- **Iterative Refinement**: Adjust track parameters based on real-world usage

**Deliverables**: 100% OpenGov operation on mainnet

:::warning
The timeline above is aspirational and subject to change based on community readiness and technical development.
:::

## Governance Tracks (Proposed)

Each track will have customized parameters:

| Track | Approval Threshold | Voting Period | Support Required | Decision Deposit |
|-------|-------------------|---------------|------------------|------------------|
| Small Treasury | 50% | 7 days | 10% turnout | 100 XON |
| Large Treasury | 60% | 14 days | 20% turnout | 1,000 XON |
| Technical | 70% | 21 days | 15% turnout | 500 XON |
| Marketing | 55% | 10 days | 10% turnout | 100 XON |
| Emergency | 80% | 24 hours | 30% turnout | 5,000 XON |

:::info Decision Deposits
Proposers must lock XON as a deposit (returned if proposal passes, slashed if spam). This prevents governance flooding.
:::

## Conviction Voting Explained

OpenGov introduces **time-weighted voting**:

- **0.1x**: No lockup (vote immediately refundable)
- **1x**: Lock for 7 days after voting
- **2x**: Lock for 14 days (vote counts double)
- **4x**: Lock for 28 days (vote counts 4x)
- **6x**: Lock for 56 days (vote counts 6x)

**Example**: Alice holds 1,000 XON and votes with 4x conviction. Her vote counts as **4,000 XON** but her tokens are locked for 28 days post-vote.

This ensures long-term stakeholders have more influence than short-term speculators.

## Delegation System

Token holders can delegate voting power:

- **Domain-Specific**: Delegate treasury decisions to one expert, technical to another
- **Revocable**: Reclaim delegation at any time
- **Transparent**: All delegations visible on-chain
- **Cascading**: Delegates can sub-delegate (with proper safeguards)

### Example Use Case

Bob is a casual XON holder who doesn't have time to review every proposal. He delegates:

- Treasury track → Alice (known for financial prudence)
- Technical track → Carol (respected Substrate developer)
- Marketing track → He votes directly (personal interest)

Bob retains full control while leveraging expert judgment where needed.

## Community Involvement

Help shape Xode's OpenGov transition:

- **Join Governance Forums**: [governance.xode.net](https://governance.xode.net) for discussions
- **Test on Testnet**: Participate in Phase 2 simulations
- **Provide Feedback**: Suggest track parameters or improvements
- **Become a Delegate**: Volunteer to represent community interests

:::tip Stay Updated
Follow announcements in [Discord](https://discord.gg/V6DETUY7Cy) and the [@XodeNet Twitter](https://x.com/XodeNet) for governance milestones.
:::

## Success Metrics

We'll measure OpenGov success by:

- **Participation Rate**: % of circulating supply voting
- **Proposal Throughput**: Number of proposals processed per month
- **Decision Quality**: Community satisfaction surveys
- **Decentralization Index**: Concentration of voting power across holders

## Conclusion

The migration to OpenGov represents Xode's commitment to long-term decentralization and community empowerment. While the current council system provided a strong foundation during the network's early days, OpenGov will unlock the full potential of community-driven governance.

By thoughtfully designing tracks, educating users, and phasing the transition, Xode aims to set a new standard for parachain governance in the Polkadot ecosystem.
