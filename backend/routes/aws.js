const express = require('express');
const { EC2Client, DescribeInstancesCommand } = require('@aws-sdk/client-ec2');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

const allowedRegions = [
  'ap-south-1',
  'ap-south-2',
  'us-east-1',
  'us-west-2',
  'eu-west-1'
];

router.get('/ec2/instances', authenticateToken, async (req, res) => {
  const region = req.query.region || 'ap-south-1';

  if (!allowedRegions.includes(region)) {
    return res.status(400).json({
      error: 'Unsupported AWS region.'
    });
  }

  try {
    const ec2 = new EC2Client({ region });

    const result = await ec2.send(
      new DescribeInstancesCommand({})
    );

    const instances = (result.Reservations || []).flatMap(reservation =>
      (reservation.Instances || []).map(instance => ({
        instanceId: instance.InstanceId,
        name: instance.Tags?.find(tag => tag.Key === 'Name')?.Value || 'Unnamed',
        instanceType: instance.InstanceType,
        state: instance.State?.Name || 'unknown',
        availabilityZone: instance.Placement?.AvailabilityZone || null,
        privateIpAddress: instance.PrivateIpAddress || null,
        publicIpAddress: instance.PublicIpAddress || null,
        launchTime: instance.LaunchTime || null
      }))
    );

    return res.status(200).json({
      region,
      totalInstances: instances.length,
      instances
    });
  } catch (error) {
    console.error('AWS EC2 retrieval error:', error.name);

    if (error.name === 'AccessDenied' || error.name === 'UnauthorizedOperation') {
      return res.status(403).json({
        error: 'IAM role does not have permission to describe EC2 instances.'
      });
    }

    return res.status(502).json({
      error: 'Unable to retrieve EC2 instances from AWS.'
    });
  }
});

module.exports = router;
